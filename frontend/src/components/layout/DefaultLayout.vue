<template>
  <div class="min-h-screen bg-slate-50 text-slate-950">

    <!-- Header -->
    <Header />

    <!-- Content -->
    <div class="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">

      <main class="flex-1">
        <router-view />
      </main>

    </div>

  </div>
</template>

<script setup>
        import Header from './Header.vue';
</script>