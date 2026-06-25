import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

// Auth
export const registerUser = (data) =>
  API.post("/auth/register", data);

export const loginUser = (data) =>
  API.post("/auth/login", data);

// Income
export const addIncome = (data) =>
  API.post("/income/add", data);

export const getIncome = () =>
  API.get("/income");

export const updateIncome = (id, data) =>
  API.put(`/income/${id}`, data);

export const deleteIncome = (id) =>
  API.delete(`/income/${id}`);

// Expense
export const addExpense = (data) =>
  API.post("/expense/add", data);

export const getExpenses = () =>
  API.get("/expense");

export const updateExpense = (id, data) =>
  API.put(`/expense/${id}`, data);

export const deleteExpense = (id) =>
  API.delete(`/expense/${id}`);

// Dashboard
export const getDashboardData = () =>
  API.get("/dashboard");

// Profile
export const getProfile = () =>
  API.get("/user/profile");

export const updateProfile = (data) =>
  API.put("/user/profile", data);

export default API;