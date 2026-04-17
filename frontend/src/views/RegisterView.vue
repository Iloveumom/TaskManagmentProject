<template>
    
  <section class="min-h-screen flex  justify-center bg-slate-100 px-4">

    <!-- TOAST -->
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

    <div class="w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl grid lg:grid-cols-2">
      <!-- LEFT -->
      <div class="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 p-10 text-white">
        <h1 class="text-4xl font-bold leading-tight">
          Welcome 👋
        </h1>
        <p class="mt-3 text-blue-100">
          Build your workspace with modern productivity system.
        </p>

        <div class="mt-10 space-y-3 text-sm">
          <div class="rounded-xl bg-white/10 px-4 py-3">⚡ Fast performance</div>
          <div class="rounded-xl bg-white/10 px-4 py-3">🔒 Secure system</div>
          <div class="rounded-xl bg-white/10 px-4 py-3">📊 Smart dashboard</div>
        </div>
      </div>

      <!-- RIGHT -->
      <div class="p-10">

        <h2 class="text-2xl font-bold text-slate-900">Create Account</h2>
        <p class="text-sm text-slate-500 mb-6">Fill your details</p>

        <form class="space-y-5" @submit.prevent="submitRegister">

          <!-- USERNAME -->
          <div>
            <input
              v-model="form.username"
              @input="debounceValidate('username')"
              @blur="validateField('username')"
              placeholder="Username"
              class="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
            />
            <div class="h-4">
                            <p v-if="errors.username" class="text-xs text-red-500">
                            {{ errors.username }}
                            </p>
            </div>
          </div>

          <!-- EMAIL -->
          <div>
            <input
              v-model="form.email"
              @input="debounceValidate('email')"
              @blur="validateField('email')"
              placeholder="Email"
              class="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
            />
             <div class="h-4">
            <p v-if="errors.email" class="text-xs text-red-500">
              {{ errors.email }}
            </p>
            </div>
          </div>

          <!-- PASSWORD -->
          <div>
            <input
              v-model="form.password"
              type="password"
              @input="debounceValidate('password')"
              @blur="validateField('password')"
              placeholder="Password"
              class="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
            />
           <div class="h-4"> 
            <p v-if="errors.password" class="text-xs text-red-500">
              {{ errors.password }}
            </p>
            </div>  
          </div>

          <!-- CONFIRM -->
          <div>
            <input
              v-model="form.confirmPassword"
              type="password"
              @input="debounceValidate('confirmPassword')"
              @blur="validateField('confirmPassword')"
              placeholder="Confirm Password"
              class="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
            />
            <div class="h-4">
            <p v-if="errors.confirmPassword" class="text-xs text-red-500">
              {{ errors.confirmPassword }}
            </p>
            </div>
          </div>

          <!-- API ERROR -->
          <p v-if="errors.api" class="text-sm text-red-600">
            {{ errors.api }}
          </p>

          <!-- BUTTON -->
          <button
            type="submit"
            :disabled="loading.value"
            class="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:bg-slate-400"
          >
            <span v-if="loading.value">Creating account...</span>
            <span v-else>Create Account</span>
          </button>
   
        </form>
          <div class="rounded-[1.75rem] border border-slate-200 text-center text-decoration underline bg-slate-50 px-5 py-4 text-sm text-slate-600">
            <p>
             
              <router-link to="/login" class="font-semibold text-indigo-600 text-center hover:text-indigo-700">
                Log In
              </router-link>
            </p>
          </div>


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