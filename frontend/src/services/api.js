import axios from "axios"
import { useAuth } from "../composables/useAuth"

const BASE_URL = "http://localhost:8000/api/"

// helper
const getAuthHeader = () => {
  const { token } = useAuth()
  return {
    Authorization: `Bearer ${token.value}`
  }
}

// =====================
// BOARD APIs
// =====================

export const getBoards = async () => {
  const res = await axios.get(BASE_URL + "boards/", {
    headers: getAuthHeader()
  })
  return res.data
}

export const createBoard = async (payload) => {
  const res = await axios.post(BASE_URL + "boards/", payload, {
    headers: getAuthHeader()
  })
  return res.data
}

export const updateBoard = async (id, data) => {
  const res = await axios.patch(
    BASE_URL + `boards/${id}/`,
    data,
    {
      headers: getAuthHeader()
    }
  )
  return res.data
}

export const deleteBoard = async (id) => {
  await axios.delete(
    BASE_URL + `boards/${id}/`,
    {
      headers: getAuthHeader()
    }
  )
  return true
}

// =====================
// LIST APIs
// =====================

export const getBoardLists = async (boardId) => {
  const res = await axios.get(
    `${BASE_URL}boards/${boardId}/lists/`,
    {
      headers: getAuthHeader()
    }
  )
  return res.data
}

export const createList = async (payload) => {
  const res = await axios.post(
    BASE_URL + "lists/",
    payload,
    {
      headers: getAuthHeader()
    }
  )
  return res.data
}

// update list title
export const updateList = async (id, data) => {
  const res = await axios.patch(
    BASE_URL + `lists/${id}/`,
    data,
    {
      headers: getAuthHeader()
    }
  )
  return res.data
}

// delete list
export const deleteList = async (id) => {
  await axios.delete(
    BASE_URL + `lists/${id}/`,
    {
      headers: getAuthHeader()
    }
  )
  return true
}

// =====================
// TASK APIs
// =====================

export const createTask = async (data) => {
  const res = await axios.post(
    BASE_URL + "tasks/",
    data,
    {
      headers: getAuthHeader()
    }
  )
  return res.data
}
export const updateTask = async (id, data) => {
  const res = await axios.patch(`${BASE_URL}tasks/${id}/`, data, {
    headers: getAuthHeader()
  })
  return res.data
}

export const deleteTask = async (id) => {
  await axios.delete(`${BASE_URL}tasks/${id}/`, {
    headers: getAuthHeader()
  })
}