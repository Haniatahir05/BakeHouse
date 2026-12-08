
import express from "express";

// Import custom cake controller functions.
import {
  customCakeController,
  viewCustomCakesController
} from "../Controller/CustomCakeController.js";

// Import middleware to check login and user role.
import { authenticate, authorize } from "../Middleware/auth.js";

// Create an Express router.
const router = express.Router();


// ADD CUSTOM CAKE REQUEST
// Check if the user is logged in.
// Allow only customers to submit custom cake requests.
router.post(
  "/CustomCakes",
  authenticate,
  authorize("customer"),
  customCakeController
);


// VIEW ALL CUSTOM CAKE REQUESTS
// Check if the user is logged in.
// Allow only admins to view all custom cake requests.
router.get(
  "/CustomCakes",
  authenticate,
  authorize("admin"),
  viewCustomCakesController
);


// Export the router so it can be used in the main server file.
export default router;
