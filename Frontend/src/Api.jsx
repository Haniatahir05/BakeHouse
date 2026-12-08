
import axios from "axios";

// Create connection between frontend and backend.
const api = axios.create({

  // Set the backend URL.
  // If no URL is given, use localhost port 3000.
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000"
});


// ADD PRODUCT
export async function addProductAxiosFunction(data) {

  // Show message in browser console.
  console.log("addProductAxiosFunction called");

  // Get admin token from browser storage.
  const token = localStorage.getItem("adminAccessToken");

  // Send product data to the backend.
  // Also send admin token for permission checking.
  return api.post("/services/AddProduct", data, {
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  });
}


// CREATE CUSTOM CAKE
export function createCustomCake(data) {

  // Get customer token from browser storage.
  const token = localStorage.getItem("customerAccessToken");

  // Send custom cake details to the backend.
  return api.post("/customcakes/CustomCakes", data, {
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  });
}


// CREATE ORDER
export function createOrder(data) {

  // Get customer token from browser storage.
  const token = localStorage.getItem("customerAccessToken");

  // Send order details to the backend.
  return api.post("/orders/Orders", data, {
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  });
}


// VIEW CUSTOMER ORDERS
export function getMyOrders() {

  // Get customer token from browser storage.
  const token = localStorage.getItem("customerAccessToken");

  // Get all orders of the logged-in customer.
  return api.get("/orders/Orders/Mine", {
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  });
}


// VIEW RIDER ASSIGNED ORDERS
export function getAssignedOrders() {

  // Get rider token from browser storage.
  const token = localStorage.getItem("riderAccessToken");

  // Get orders assigned to this rider.
  return api.get("/orders/Orders/Assigned", {
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  });
}


// UPDATE ORDER STATUS
export function updateOrderStatus(orderId, status, role = "admin") {

  // Get token according to the user's role.
  const token = localStorage.getItem(
    role === "rider" ? "riderAccessToken" : "adminAccessToken"
  );

  // Send the new order status to the backend.
  // Also send the user's token.
  return api.put(`/orders/Orders/${orderId}/status`, { status }, {
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  });
}


// Export API so other files can use these functions.
export default api;
 