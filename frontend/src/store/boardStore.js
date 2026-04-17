import { defineStore } from "pinia"
import { ref, watch } from "vue"
import {
  getBoards,
  createBoard,
  getBoardLists,
  createList,
  createTask,
  deleteBoard,
  updateBoard,
  updateList,
  deleteList, 
  deleteTask,
  updateTask
} from "../services/api"

export const useBoardStore = defineStore("board", () => {

  // =====================
  // STATE
  // =====================
  const boards = ref([])
  const activeBoard = ref(null)

  const lists = ref([])

  const showModal = ref(false)
  const showListModal = ref(false)
  const showDeleteModal = ref(false)

  const loading = ref(false)
  const loadingLists = ref(false)

  const deleteTargetBoard = ref(null)

  const showDeleteTaskModal = ref(false)
  const deleteTargetTask = ref(null)


  // =====================
  // BOARDS
  // =====================

  const fetchBoards = async () => {
    try {
      const data = await getBoards()
      boards.value = data

      // auto select first board
      if (data.length && !activeBoard.value) {
        activeBoard.value = data[0].id
      }

    } catch (err) {
      console.error("Boards fetch failed", err)
    }
  }

  const selectBoard = (id) => {
    activeBoard.value = id
  }

  const handleCreateBoard = async (form) => {
    loading.value = true
    try {
      const newBoard = await createBoard(form)
      boards.value.push(newBoard)
      form.name = ""
      form.description = ""
      activeBoard.value = newBoard.id
      showModal.value = false

    } catch (err) {
      console.error(err)
    } finally {
      loading.value = false
    }
  }

  const startEditBoard = (board) => {
    board._editing = true
    board._tempName = board.name
  }

  const saveBoardName = async (board) => {
    if (!board._tempName?.trim()) return

    try {
      await updateBoard(board.id, { name: board._tempName })
      board.name = board._tempName
    } catch (err) {
      console.error(err)
    }

    board._editing = false
  }

  const confirmDeleteBoard = (board) => {
    deleteTargetBoard.value = board
    showDeleteModal.value = true
  }

  const deleteBoardAction = async () => {
    const id = deleteTargetBoard.value.id

    await deleteBoard(id)

    boards.value = boards.value.filter(b => b.id !== id)

    if (activeBoard.value === id) {
      activeBoard.value = boards.value[0]?.id || null
    }

    showDeleteModal.value = false
    deleteTargetBoard.value = null
  }

  // =====================
  // LISTS
  // =====================

  const fetchLists = async (boardId) => {
    if (!boardId) return

    loadingLists.value = true

    try {
      const res = await getBoardLists(boardId)

     lists.value = res.map(list => ({
  ...list,
  tasks: (list.tasks || []).map(task => ({
    ...task,
    _editingTitle: false,
    _editingDesc: false,
    _tempTitle: task.title,
    _tempDesc: task.description
  })),

  _showTaskForm: false,
  _taskTitle: "",
  _taskDesc: "",
  _taskError: "",
  _editing: false,
  _tempTitle: ""
}))
    } catch (err) {
      console.error(err)
    } finally {
      loadingLists.value = false
    }
  }

  const handleCreateList = async (title) => {
    const newList = await createList({
      title,
      board: activeBoard.value
    })

    lists.value.push(newList)
  }
// EDIT START
const startEditList = (list) => {
  list._editing = true
  list._tempTitle = list.title
}

// SAVE
const saveListTitle = async (list) => {
  if (!list._tempTitle?.trim()) return

  try {
    await updateList(list.id, { 
      title: list._tempTitle
    })

    list.title = list._tempTitle
  } catch (err) {
    console.error(err)
  }

  list._editing = false
}
const deleteTargetList = ref(null)
const showDeleteListModal = ref(false)

const confirmDeleteList = (list) => {
 
  deleteTargetList.value = list
  showDeleteListModal.value = true
}

const deleteListAction = async () => {
  const id = deleteTargetList.value.id

  await deleteList(id) // API

  lists.value = lists.value.filter(l => l.id !== id)

  showDeleteListModal.value = false
  deleteTargetList.value = null
}
  // =====================
  // TASKS
  // =====================

  const handleCreateTask = async (list) => {
    const title = list._taskTitle?.trim()

    if (!title) {
      list._taskError = "Task title required"
      return
    }

    try {
      const newTask = await createTask({
        title,
        description: list._taskDesc,
        list: list.id
      })

      list.tasks.push(newTask)

      list._taskTitle = ""
      list._taskDesc = ""
      list._showTaskForm = false

    } catch (err) {
      list._taskError = "Task create failed"
    }
  }

  const cancelInlineTask = (list) => {
    list._taskTitle = ""
    list._taskDesc = ""
    list._taskError = ""
    list._showTaskForm = false
  }
const startEditTaskTitle = (task) => {
  task._editingTitle = true
  task._tempTitle = task.title
}

const startEditTaskDesc = (task) => {
  task._editingDesc = true
  task._tempDesc = task.description
}
const saveTaskTitle = async (task) => {
  if (!task._tempTitle?.trim()) return

  await updateTask(task.id, {
    title: task._tempTitle
  })

  task.title = task._tempTitle
  task._editingTitle = false
}

const saveTaskDesc = async (task) => {
  await updateTask(task.id, {
    description: task._tempDesc
  })

  task.description = task._tempDesc
  task._editingDesc = false
}
const confirmDeleteTask = (task, list) => {
  deleteTargetTask.value = task
  deleteTargetList.value = list
  showDeleteTaskModal.value = true
}
const deleteTaskAction = async () => {
  const taskId = deleteTargetTask.value.id
  
  try {
    await deleteTask(taskId)

    // remove from correct list
    deleteTargetList.value.tasks =
      deleteTargetList.value.tasks.filter(t => t.id !== taskId)

  } catch (err) {
    console.error("Delete failed", err)
  }

  showDeleteTaskModal.value = false
  deleteTargetTask.value = null
  deleteTargetList.value = null
}
const startEditTask = (task) => {
  task._editing = true
  task._tempTitle = task.title
  task._tempDesc = task.description
}

const saveTask = async (task) => {
  if (!task._tempTitle?.trim()) return

  try {
    await updateTask(task.id, {
      title: task._tempTitle,
      description: task._tempDesc
    })

    task.title = task._tempTitle
    task.description = task._tempDesc
  } catch (err) {
    console.error(err)
  }

  task._editing = false
}
  // =====================
  // WATCH (auto load lists)
  // =====================

  watch(activeBoard, async (newId) => {
    if (!newId) {
      lists.value = []
      return
    }
    await fetchLists(newId)
  })

  return {
    // state
    boards,
    activeBoard,
    lists,

    showModal,
    showListModal,
    showDeleteModal,

    loading,
    loadingLists,

    deleteTargetBoard,

    showDeleteListModal,

    // actions
    fetchBoards,
    selectBoard,

    handleCreateBoard,
    startEditBoard,
    saveBoardName,

    confirmDeleteBoard,
    deleteBoardAction,

    fetchLists,
    handleCreateList,

    handleCreateTask,
    cancelInlineTask,

    startEditList,
    saveListTitle,
    confirmDeleteList,
    deleteListAction,

    showDeleteTaskModal,
    startEditTaskTitle,
    startEditTaskDesc,
    saveTaskTitle,
    saveTaskDesc,
    confirmDeleteTask,
    deleteTaskAction,
    startEditTask,
    saveTask,

  }

})