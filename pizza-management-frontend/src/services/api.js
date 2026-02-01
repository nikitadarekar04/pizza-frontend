import axios from "axios";


const getToken = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user?.token;
};

const api = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
    ...(getToken() && { Authorization: getToken() })
  }
});

/* ========= AUTH ========= */
export const loginUser = (data) => api.post("/auth/login", data);
export const registerUser = (data) => api.post("/auth/register", data);

/* ========= MENU ========= */
export const getMenu = () => api.get("/menu");

/* ========= ORDERS ========= */
// api.js
 // your axios instance

// Place a new order
export const placeOrder = (orderRequest) => api.post("/orders/place", orderRequest);


export const getUserOrders = (userId) =>
  api.get(`/orders/user/${userId}`);

export const getAllOrders = () =>
  api.get("/orders");



export const updateOrderStatus = (orderId, status) => {
  // send an object with a "status" property
  return axios.put(`http://localhost:8080/orders/${orderId}/status`, {
    status: status
  });
};



export default api;
