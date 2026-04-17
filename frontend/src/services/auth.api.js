import axios from "axios";

const BASE_URL = "http://localhost:8000/api";

export const registerApi = (data) => {
  return axios.post(`${BASE_URL}/auth/register/`, data);
};
export const loginApi = (data) => {
  return axios.post(`${BASE_URL}/auth/login/`, data);
};