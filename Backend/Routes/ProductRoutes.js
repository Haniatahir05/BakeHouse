
import express from "express";

// Import functions that handle product operations.
import {
  productController,
  viewProductsController,
  editProductController,
  deleteProductController
} from "../Controller/ProductController.js";

// Import middleware to check login and user role.
import { authenticate, authorize } from "../Middleware/auth.js";

// Create an Express router.
const router = express.Router();


// ADD PRODUCT
// Check if the user is logged in and is an admin.
// Only admin can add a new product.
router.post(
  "/AddProduct",
  authenticate,
  authorize("admin"),
  productController
);


// EDIT PRODUCT
// Check if the user is logged in and is an admin.
// Update an existing product using its product ID.
router.post(
  "/edit/:productId",
  authenticate,
  authorize("admin"),
  editProductController
);


// DELETE PRODUCT
// Check if the user is logged in and is an admin.
// Delete a product using its product ID.
router.delete(
  "/:productId",
  authenticate,
  authorize("admin"),
  deleteProductController
);


// VIEW PRODUCTS
// Get all products and show them to the frontend.
// No login is required for this route.
router.get(
  "/Products",
  viewProductsController
);


// Export the router so it can be used in the main server file.
export default router;
