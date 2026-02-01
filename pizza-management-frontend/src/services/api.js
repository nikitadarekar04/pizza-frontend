import axios from "axios";

const getToken = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user?.token;
};

const api = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
});

// OPTIONAL: attach token automatically
api.interceptors.request.use(config => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = token;
  }
  return config;
});

/* ========= AUTH ========= */
export const loginUser = (data) => api.post("/auth/login", data);
export const registerUser = (data) => api.post("/auth/register", data);

/* ========= MENU ========= */
export const getMenu = () => api.get("/menu");

/* ========= ORDERS ========= */
export const placeOrder = (orderRequest) =>
  api.post("/orders/place", orderRequest);

export const getUserOrders = (userId) =>
  api.get(`/orders/user/${userId}`);

export const getAllOrders = () =>
  api.get("/orders");

export const updateOrderStatus = (orderId, status) =>
  api.put(`/orders/${orderId}/status`, { status });

/* ========= USERS (ADMIN) ========= */
export const getAllUsers = () => api.get("/auth");
export const deleteUser = (id) => api.delete(`/auth/${id}`);

export default api;
