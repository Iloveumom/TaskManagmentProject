import { reactive } from "vue";
import { useRouter } from "vue-router";
import { loginApi, registerApi } from "../services/auth.api";
import { useAuth } from "../composables/useAuth";

export function authFrom() {
  const router = useRouter(); // router instance for navigation
  const { setToken } = useAuth(); // useAuth composable for token management
``
  const form = reactive({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const errors = reactive({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    api: "",
  });

  const loading = reactive({ value: false });

  const toast = reactive({
    message: "",
    status: "success",
  });

  // validate individual field
  const validateField = (field) => {
    errors.api = "";

    if (field === "username") {
      errors.username = form.username.trim()
        ? ""
        : "Username is required";
    }

    if (field === "email") {
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
      errors.email = ok ? "" : "Enter valid email address";
    }

    if (field === "password") {
      errors.password =
        form.password.length >= 6
          ? ""
          : "Password must be at least 6 characters";
    }

    if (field === "confirmPassword") {
      errors.confirmPassword =
        form.confirmPassword === form.password
          ? ""
          : "Passwords do not match";
    }
  };

  // validate register form
  const validateAll = () => {
    validateField("username");
    validateField("email");
    validateField("password");
    validateField("confirmPassword");

    return (
      !errors.username &&
      !errors.email &&
      !errors.password &&
      !errors.confirmPassword
    );
  };

  // validate login form
  const validateLogin = () => {
    validateField("email");
    validateField("password");

    return !errors.email && !errors.password;
  };

  // login handler
  const submitLogin = async () => {
    if (!validateLogin()) return;
    loading.value = true;
    errors.api = "";

    try {
      const res = await loginApi({
        email: form.email,
        password: form.password,
      });
    setToken(res.data.access, res.data.user);

      toast.message = "Login successful";
      toast.status = "success";

      // redirect after login
      router.push("/dashboard");
    } catch (err) {
  toast.status = "error";
      const data = err?.response?.data;

      if (data) {
        const firstKey = Object.keys(data)[0];
        toast.message = data[firstKey][0];
      } else {
        toast.message = "Server error occurred!";
      }
    } finally {
      loading.value = false;
      setTimeout(() => {
        toast.message = "";
      }, 2000);
    }
  };

  // register handler
  const submitRegister = async () => {
    if (!validateAll()) return;

    loading.value = true;
    errors.api = "";

    try {
      const res = await registerApi({
        username: form.username,
        email: form.email,
        password: form.password,
      });

      // store token after registration
     
    setToken(res.data.access, res.data.user);

      toast.message = "Account created successfully";
      toast.status = "success";

      // redirect after registration
      router.push("/dashboard");
    } catch (err) {
      toast.status = "error";
      const data = err?.response?.data;

      if (data) {
        const firstKey = Object.keys(data)[0];
        toast.message = data[firstKey][0];
      } else {
        toast.message = "Server error occurred!";
      }
    } finally {
      loading.value = false;
      setTimeout(() => {
        toast.message = "";
      }, 2000);
    }
  };

  let timer;
  const debounceValidate = (field) => {
    clearTimeout(timer);

    timer = setTimeout(() => {
      validateField(field);
    }, 1000);
  };

  return {
    form,
    errors,
    loading,
    toast,
    validateField,
    submitRegister,
    submitLogin,
    debounceValidate,
  };
}