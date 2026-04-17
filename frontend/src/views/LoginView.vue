<template>
  <section class="mx-auto max-w-6xl px-4  sm:px-6 lg:px-8">
    <div
      v-if="toast.message"
      class="fixed top-6 right-6 z-50 rounded-xl  px-5 py-3 text-sm text-white shadow-lg"
      :class="{
        'bg-green-500': toast.status === 'success',
  'bg-yellow-500': toast.status === 'pending',
  'bg-red-500': toast.status === 'error'
      }"
        >
      {{ toast.message }}
    </div>
    <div class="grid gap-8 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_35px_80px_-35px_rgba(15,23,42,0.18)] lg:grid-cols-[1.1fr_0.9fr]">

      <div class="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 p-10 text-white">
        <div class="max-w-xl">
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-300">
            Welcome back
          </p>
          <h1 class="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            Sign in and continue your work.
          </h1>
          <p class="mt-6 text-base leading-7 text-slate-300">
            A calm workspace helps you stay focused. Log in to access your projects, lists, and tasks with ease.
          </p>
        </div>

        <div class="mt-10 grid gap-4 rounded-[1.75rem] border border-white/10 bg-white/5 p-6 text-sm text-slate-200 shadow-lg shadow-slate-950/10">
          <p class="font-semibold">New to the app?</p>
          <p>Register below to build your first project and start organizing tasks faster.</p>
        </div>
      </div>

      <div class="p-8 sm:p-10">
        <div class="mb-8">
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-600">
            Login
          </p>
          <h2 class="mt-3 text-3xl font-semibold text-slate-950">
            Access your dashboard.
          </h2>
          <p class="mt-3 text-sm leading-6 text-slate-600">
            Use your credentials to sign in and keep moving.
          </p>
        </div>

        <form class="grid gap-5" @submit.prevent="submitLogin">

          <!-- Email-->
           <div>
            <input
              v-model="form.email"
              @input="debounceValidate('email')"
               autocomplete="email"
               type="email"
              @blur="validateField('email')"
              placeholder="Email address"
              class="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
            />
            <div class="h-4">
                            <p v-if="errors.email" class="text-xs text-red-500">
                            {{ errors.email }}
                            </p>
            </div>
          </div>

          <!-- Password -->
          <div class="grid gap-2">
            <label class="text-sm font-semibold text-slate-700">Password</label>
            <input
              v-model="form.password"
              type="password"
              @input="debounceValidate('password')"
              @blur="validateField('password')"
              autocomplete="password"
               placeholder="Password"
              class="rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
            <div class="h-4">
            <p v-if="errors.password" class="text-xs text-red-500">
              {{ errors.password }}
            </p>
            </div>
          </div>
          
          

          <!-- Button -->
                <!-- BUTTON -->
          <button
            type="submit"
            :disabled="loading.value"
            class="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:bg-slate-400"
          >
            <span v-if="loading.value">Signing in...</span>
            <span v-else>Sign In</span>
          </button>

          <!-- Footer -->
          <div class="rounded-[1.75rem] border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-600">
            <p>
              Don’t have an account?
              <router-link to="/register" class="font-semibold text-indigo-600 hover:text-indigo-700">
                Create one here
              </router-link>
            </p>
          </div>

        </form>
      </div>

    </div>
  </section>
</template>

<script setup>
import { authFrom } from "../composables/useAuthForm";
const {
  form,
  errors,
  loading,
  toast,
  validateField,
  submitRegister,
  submitLogin,
  debounceValidate,
} = authFrom();
</script>