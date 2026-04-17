<template>
  <header
    :class="[
  'sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 shadow-xl shadow-slate-200/50 backdrop-blur-sm transition-transform duration-300',
  { '-translate-y-full': hidden, 'translate-y-0': !hidden }
]"
  >
    <div class="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-600">Task Manager</p>
        <h1 class="text-xl font-semibold leading-tight text-slate-950 sm:text-2xl">Make work clear, calm, and easy to act on.</h1>
      </div>

      <nav class="flex flex-wrap items-center gap-3">
        <router-link class="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200" to="/" v-if="route.name !== 'Home'">Home</router-link>
         <RouterLink v-if="isAuthenticated && route.name !== 'Dashboard'" to="/dashboard">
             Dashboard
        </RouterLink>
        <router-link class="rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"  v-if="route.name !== 'Login' && !isAuthenticated" to="/login">Login</router-link>
      <button v-if="isAuthenticated" @click="logout">
      Logout
    </button>

      </nav>
    </div>
  </header>
  
</template>

<script setup>
import { useRoute } from 'vue-router'
import { onMounted, onUnmounted, ref } from 'vue'
import { useAuth } from "../../composables/useAuth";

const { isAuthenticated, clearToken } = useAuth();

const logout = () => {
  clearToken();
  window.location.href = "/login";
};

const route = useRoute()
const hidden = ref(false)
let lastScroll = 0

const handleScroll = () => {
  const current = window.scrollY
  hidden.value = current > lastScroll && current > 80
  lastScroll = current
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
