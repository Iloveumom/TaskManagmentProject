<template>
  <div class="min-w-[280px] w-[280px] flex flex-col bg-slate-900 rounded-2xl p-4">

    <!-- HEADER -->
    <div class="flex justify-between items-center mb-4">

      <div class="flex-1">
        <input
          v-if="list._editing"
          v-model="list._tempTitle"
          @keyup.enter="emit('save-list-title', list)"
          @blur="emit('save-list-title', list)"
          class="w-full bg-black border px-2 py-1 rounded text-white"
        />

        <h3
          v-else
          class="text-white"
          @dblclick="emit('start-edit-list', list)"
        >
          {{ list.title }}
        </h3>
      </div>

      <div class="flex gap-2">
        <button @click="emit('start-edit-list', list)">
          <Pencil class="w-4 text-white"/>
        </button>
        <button @click="emit('confirm-delete-list', list)">
          <Trash2 class="w-4 text-red-400"/>
        </button>
      </div>

    </div>

    <!-- TASKS -->
    <div class="space-y-3 flex-1 max-h-[60vh] overflow-y-auto">

      <div
        v-for="task in list.tasks"
        :key="task.id"
        class="bg-slate-800 p-3 rounded relative group"
      >

        <!-- EDIT -->
        <div v-if="task._editing" class="space-y-2">

          <input
            v-model="task._tempTitle"
            class="w-full p-2 bg-black text-white border rounded"
          />

          <textarea
            v-model="task._tempDesc"
            class="w-full p-2 bg-black text-white border rounded"
          />

          <div class="flex justify-end gap-2">
            <button @click="task._editing = false">Cancel</button>

            <RoundedButton
              variant="primary"
              @click="emit('save-task', task)"
            >
              Save
            </RoundedButton>
          </div>

        </div>

        <!-- NORMAL -->
        <div v-else>

          <input
            v-if="task._editingTitle"
            v-model="task._tempTitle"
            @keyup.enter="emit('save-task-title', task)"
            @blur="emit('save-task-title', task)"
            class="w-full bg-black border px-2 py-1 rounded text-white"
          />

          <h3
            v-else
            class="text-white"
            @dblclick="emit('start-edit-task-title', task)"
          >
            {{ task.title }}
          </h3>

          <input
            v-if="task._editingDesc"
            v-model="task._tempDesc"
            @keyup.enter="emit('save-task-desc', task)"
            @blur="emit('save-task-desc', task)"
            class="w-full bg-black border px-2 py-1 rounded text-white"
          />

          <p
            v-else
            class="text-white"
            @dblclick="emit('start-edit-task-desc', task)"
          >
            {{ task.description }}
          </p>

        </div>

        <!-- ACTION -->
        <div class="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100">

          <button @click="emit('start-edit-task', task)">
            <Pencil class="w-4 text-white"/>
          </button>

          <button @click="emit('confirm-delete-task', task, list)">
            <Trash2 class="w-4 text-red-400"/>
          </button>

        </div>

      </div>

      <div v-if="!list.tasks?.length" class="text-slate-500">
        No tasks
      </div>

    </div>

    <!-- ADD TASK -->
    <div class="mt-4">

      <button
        v-if="!list._showTaskForm"
        @click="list._showTaskForm = true"
        class="text-slate-400"
      >
        + Add Task
      </button>

      <div v-else class="space-y-2">

        <input
          v-model="list._taskTitle"
          placeholder="Task title"
          class="w-full p-2 bg-black text-white border rounded"
        />

        <textarea
          v-model="list._taskDesc"
          placeholder="Description"
          class="w-full p-2 bg-black text-white border rounded"
        />

        <div class="flex justify-end gap-2">
          <button @click="emit('cancel-inline-task', list)">Cancel</button>

          <button
            class="bg-blue-600 px-3 py-1 rounded"
            @click="emit('create-task', list)"
          >
            Add
          </button>
        </div>

      </div>

    </div>

  </div>
</template>

<script setup>
import RoundedButton from "@/components/ui/RoundedButton.vue"
import { Pencil, Trash2 } from "lucide-vue-next"

defineProps({
  list: {
    type: Object,
    required: true
  }
})

const emit = defineEmits([
  'start-edit-list',
  'save-list-title',
  'confirm-delete-list',
  'confirm-delete-task',
  'start-edit-task',
  'save-task',
  'start-edit-task-title',
  'start-edit-task-desc',
  'save-task-title',
  'save-task-desc',
  'create-task',
  'cancel-inline-task'
])
</script>