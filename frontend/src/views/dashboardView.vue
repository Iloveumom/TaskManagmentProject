<template>
  <div class="p-6 flex gap-6 overflow-x-auto items-start">

    <!-- LOADING -->
    <div v-if="loadingLists" class="text-white">
      Loading...
    </div>

    <!-- EMPTY -->
    <div
      v-if="!loadingLists && lists.length == 0 && checkBoardLength > 0"
      class="flex items-center w-full"
    >
    <RoundedButton @click="openListModal" varient="primary">
      + Add your first list
    </RoundedButton>
    </div>

    <!-- LIST -->
    <ListCard
      v-for="list in lists"
      :key="list.id"
      :list="list"
      @create-task="handleCreateTask"
      @start-edit-list="startEditList"
      @save-list-title="saveListTitle"
      @confirm-delete-list="confirmDeleteList"
      @confirm-delete-task="confirmDeleteTask"
      @start-edit-task="startEditTask"
      @save-task="saveTask"
      @start-edit-task-title="startEditTaskTitle"
      @start-edit-task-desc="startEditTaskDesc"
      @save-task-title="saveTaskTitle"
      @save-task-desc="saveTaskDesc"/>

    <!-- ADD LIST -->
    <roundedButton 
      v-if="lists.length > 0"
      @click="openListModal"
      class="min-w-[280px] flex items-center justify-center bg-slate-800 cursor-pointer text-white"
    >
      + Add More List
    </roundedButton>

  </div>

 
<!-- ADD LIST MODAL -->
<div
  v-if="showListModal"
  class="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
>
  <div class="bg-slate-900 w-[400px] p-5 rounded-xl border border-slate-700">

    <h2 class="text-white text-lg mb-4">Create List</h2>

    <input
      v-model="listForm.title"
      @blur="listTouched.title = true"
      placeholder="List Title"
      class="w-full px-3 py-2 mb-2 bg-black border border-slate-700 text-white rounded"
    />

    <p class="text-red-500 text-xs h-5">
      {{ listError }}
    </p>

    <div class="flex justify-end gap-2 mt-4">

      <button @click="closeListModal" class="text-slate-300">
        Cancel
      </button>

      <button
        @click="submitList"
        :disabled="listLoading || !isListValid"
        class="bg-blue-600 px-3 py-1 rounded disabled:opacity-50"
      >
        {{ listLoading ? "Creating..." : "Add" }}
      </button>

    </div>

  </div>
</div>
 <!-- DELETE TASK MODAL -->
  <div
    v-if="showDeleteTaskModal"
    class="fixed inset-0 bg-black/60 flex items-center justify-center"
  >
    <div class="bg-slate-900 p-5 rounded">

      <h2 class="text-white mb-4">Delete Task?</h2>
            <p class="text-slate-400 mb-4">This action cannot be undone.</p>

      <div class="flex justify-end gap-2">
        <button @click="showDeleteTaskModal = false">
          Cancel
        </button>

        <button
          class="bg-red-600 px-3 py-1 rounded"
          @click="deleteTaskAction"
        >
          Delete
        </button>
      </div>

    </div>
  </div>
 <!-- DELETE LIST MODAL -->
  <div
    v-if="showDeleteListModal"
    class="fixed inset-0 bg-black/60 flex items-center justify-center"
  >
    <div class="bg-slate-900 p-5 rounded">

      <h2 class="text-white mb-4">Delete List?</h2>
      <p class="text-slate-400 mb-4">This action cannot be undone.</p>
      <div class="flex justify-end gap-2">
        <button @click="showDeleteListModal = false">
          Cancel
        </button>

        <button
          class="bg-red-600 px-3 py-1 rounded"
          @click="deleteListAction"
        >
          Delete
        </button>
      </div>

    </div>
  </div>
</template>
<script setup>
import RoundedButton from "@/components/ui/RoundedButton.vue"
import { Pencil, Trash2 } from "lucide-vue-next"
import { ref,computed  } from "vue"
import { storeToRefs } from "pinia"
import { useBoardStore } from "@/store/boardStore"
import ListCard from "../components/ui/ListCard.vue"

const boardStore = useBoardStore()
const checkBoardLength = computed(() => boardStore.boards.length)
console.log(checkBoardLength.value);
//Reactive state
const {
  lists,
  loadingLists,
  activeBoard,
  showListModal,
  listLoading,
  showDeleteListModal,
  showDeleteTaskModal,
} = storeToRefs(boardStore)

//actions
const {
  //list Create cancel
  handleCreateList,
  handleCreateTask,
  cancelInlineTask,
  

  // List edit update
  startEditList,
  saveListTitle,
  confirmDeleteList,
  deleteListAction,
  confirmDeleteTask,
  deleteTaskAction,
  startEditTask,
  saveTask,
  startEditTaskTitle,
  startEditTaskDesc,
  saveTaskTitle,
  saveTaskDesc,
} = boardStore

//local form state 
const listForm = ref({ title: "" })
const listTouched = ref({ title: false })


// modal control
const openListModal = () => {
  listTouched.value = { title: false }
  showListModal.value = true
}

const closeListModal = () => {
  showListModal.value = false
  listForm.value = { title: "" }
  listTouched.value = { title: false }
}
const listError = computed(() => {
  if (!listTouched.value.title) return ""
  if (!listForm.value.title.trim()) return "List title is required"
  return ""
})
const isListValid = computed(() => {
  return listForm.value.title.trim().length > 0
})

// submit
const submitList = () => {
  listTouched.value.title = true
  if (!isListValid.value) return

  handleCreateList(listForm.value.title)
  closeListModal()
}

</script>
