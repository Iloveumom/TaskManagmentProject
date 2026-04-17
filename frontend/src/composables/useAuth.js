import { ref, computed } from "vue";

const token = ref(localStorage.getItem("token"));
const user = ref(JSON.parse(localStorage.getItem("user") || "null"));

export function useAuth() {
  const isAuthenticated = computed(() => !!token.value);

  const setToken = (newToken, userData = null) => {
    token.value = newToken;
    localStorage.setItem("token", newToken);

    if (userData) {
      user.value = userData;
      localStorage.setItem("user", JSON.stringify(userData));
    }
  };

  const clearToken = () => {
    token.value = null;
    user.value = null;
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return {
    token,
    user,
    isAuthenticated,
    setToken,
    clearToken,
  };
}