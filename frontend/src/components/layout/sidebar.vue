<template>
  <aside class="w-64 border-r border-slate-800 flex flex-col bg-black text-white">

    <!-- USER -->
    <div class="px-6 py-4 border-b border-slate-800">
      <p class="text-xs text-slate-400">
        {{ user?.email || "Guest" }}
      </p>
    </div>

    <!-- BOARDS -->
    <div class="flex-1 p-4 space-y-2">
      <p class="text-xs text-slate-400 mb-2">Boards</p>

    <div
  v-for="board in boards"
  :key="board.id"
  class="group flex items-center justify-between px-3 py-2 rounded-md cursor-pointer text-sm hover:bg-slate-800"
  :class="activeBoard === board.id ? 'bg-slate-800' : 'text-slate-300'"
  @click="selectBoard(board.id)"
>

  <!-- LEFT: BOARD NAME -->
  <div class="flex-1">
    
    <!-- EDIT MODE -->
    <input
      v-if="board._editing"
      v-model="board._tempName"
      @keyup.enter="saveBoardName(board)"
      @blur="saveBoardName(board)"
      class="w-full bg-black border border-slate-700 px-2 py-1 rounded text-white"
      autofocus
    />

    <!-- NORMAL VIEW -->
    <span
      v-else
      @dblclick.stop="startEditBoard(board)"
    >
      {{ board.name }}
    </span>

  </div>

  <!-- RIGHT: ICONS -->
  <div class="hidden group-hover:flex items-center gap-2">

    <!-- EDIT -->
    <button
      @click.stop="startEditBoard(board)"
      class="text-slate-400 hover:text-white"
    >
      ✏️
    </button>

    <!-- DELETE -->
    <button
      @click.stop="confirmDeleteBoard(board)"
      class="text-red-500 hover:text-red-400"
    >
      🗑️
    </button>

  </div>

</div>
    </div>

    <!-- CREATE -->
    <div class="p-4 border-t border-slate-800">
      <button
        @click="openModal"
        class="w-full bg-slate-800 hover:bg-slate-700 py-2 rounded-md text-sm"
      >
        + Create Board
      </button>
    </div>

    <!-- MODAL -->
    <div v-if="showModal" class="fixed inset-0 bg-black/60 flex items-center justify-center">
      
            <div class="bg-slate-900 w-[400px] p-5 rounded-xl border border-slate-700">
              <button @click="closeModal" class="text-slate-400 hover:text-white float-right">
              
        <svg class="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M6 18L18 6M6 6l12 12" />
        </svg>

        </button>
        <h2 class="text-lg mb-4">Create Board</h2>
        
              <input
          v-model="form.name"
          @blur="touched.name = true"
          placeholder="Board name"
          class="w-full mb-3 px-3 py-2 bg-black border border-slate-700 rounded"
        />
        <div  class="h-5">        
                <p v-if="nameError" class="text-red-500 text-xs">
          {{ nameError }}
        </p>
      </div>

        <textarea
          v-model="form.description"
          placeholder="Description"
          class="w-full mb-4 px-3 py-2 bg-black border border-slate-700 rounded"
        />

        <div class="flex justify-end gap-2">
          <button @click="closeModal">Cancel</button>

         <button
                @click="submitBoard(form)"
                :disabled="loading || !isFormValid"
                class="bg-blue-600 px-3 py-1 rounded disabled:opacity-50"
              >
                {{ loading ? "Creating..." : "Add" }}
</button>
        </div>

      </div>
    </div>

  </aside>
  <div
  v-if="showDeleteModal"
  class="fixed inset-0 bg-black/60 flex items-center justify-center"
>
  <div class="bg-slate-900 w-[350px] p-5 rounded-xl border border-slate-700">

    <h2 class="text-white text-lg mb-2">Delete Board?</h2>
    <p class="text-slate-400 text-sm mb-4">
      This action cannot be undone.
    </p>

    <div class="flex justify-end gap-2">

      <button
        class="text-slate-300"
        @click="showDeleteModal = false"
      >
        Cancel
      </button>

      <button
        class="bg-red-600 px-3 py-1 rounded"
        @click="deleteBoardAction"
      >
        Delete
      </button>

    </div>

  </div>
</div>
</template><script setup>
import { ref, computed } from "vue"
import { storeToRefs } from "pinia"
import { useBoardStore } from "../../store/boardStore"
import { useAuth } from "../../composables/useAuth";
const {user}=useAuth();
const boardStore = useBoardStore()

// store state
const {
  boards,
  activeBoard,
  showModal,
  loading,
  showDeleteModal
} = storeToRefs(boardStore)

// store actions
const {
  selectBoard,
  handleCreateBoard,
  deleteBoardAction,
  confirmDeleteBoard,
  startEditBoard,
  saveBoardName
} = boardStore

// 

// form
const form = ref({ name: "", description: "" })
const touched = ref({ name: false })

const nameError = computed(() => {
  if (!touched.value.name) return ""
  if (!form.value.name.trim()) return "Board name is required"
  return ""
})

const isFormValid = computed(() => {
  return form.value.name.trim().length > 0
})
const submitBoard = async () => {
  if (!isFormValid.value) return

  await handleCreateBoard(form.value)

  // reset here (correct place)
  form.value = { name: "", description: "" }
  touched.value = { name: false }
}
const openModal = () => {
  touched.value = { name: false }
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  form.value = { name: "", description: "" }
  touched.value = { name: false }
}
</script>