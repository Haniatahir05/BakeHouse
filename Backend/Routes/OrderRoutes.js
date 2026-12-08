
import express from "express";

// Import order controller functions.
import {
  createOrderController,
  viewOrdersController,
  viewCustomerOrdersController,
  viewAssignedOrdersController,
  updateOrderStatusController,
  assignRiderController
} from "../Controller/OrderController.js";

// Import middleware to check login and user role.
import { authenticate, authorize } from "../Middleware/auth.js";

// Create an Express router.
const router = express.Router();


// CREATE ORDER
// Check if the user is logged in.
// Allow only customers to place orders.
router.post(
  "/Orders",
  authenticate,
  authorize("customer"),
  createOrderController
);


// VIEW ALL ORDERS
// Check if the user is logged in.
// Allow only admins to view all orders.
router.get(
  "/Orders",
  authenticate,
  authorize("admin"),
  viewOrdersController
);


// VIEW CUSTOMER'S OWN ORDERS
// Check login and customer role.
// Show only the orders placed by the logged-in customer.
router.get(
  "/Orders/Mine",
  authenticate,
  authorize("customer"),
  viewCustomerOrdersController
);


// VIEW RIDER'S ASSIGNED ORDERS
// Check login and rider role.
// Show only the orders assigned to the logged-in rider.
router.get(
  "/Orders/Assigned",
  authenticate,
  authorize("rider"),
  viewAssignedOrdersController
);


// UPDATE ORDER STATUS
// Check if the user is logged in.
// Allow both admin and rider to update order status.
router.put(
  "/Orders/:orderId/status",
  authenticate,
  authorize("admin", "rider"),
  updateOrderStatusController
);


// ASSIGN RIDER TO ORDER
// Check login and admin role.
// Allow only admins to assign a rider to an order.
router.put(
  "/Orders/:orderId/assign-rider",
  authenticate,
  authorize("admin"),
  assignRiderController
);


// Export the router so it can be used in the main server file.
export default router;
