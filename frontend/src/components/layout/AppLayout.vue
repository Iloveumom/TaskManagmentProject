<template>
  <div class="flex min-h-screen bg-slate-100">

    <!-- Sidebar -->
    <Sidebar />

    <!-- Main Content -->
    <div class="flex-1 flex flex-col overflow-hidden">

      <!-- Header -->
      <Header />

      <!-- Page Content -->
      <main class="flex-1 overflow-auto p-6 ">
        <router-view />
      </main>

    </div>

  </div>
</template>
<script setup>
import Sidebar from './Sidebar.vue'
import Header from './Header.vue'
import { useBoardStore } from "@/store/boardStore"
import { onMounted } from "vue"

const boardStore = useBoardStore()

onMounted(() => {
  boardStore.fetchBoards()
})
</script>