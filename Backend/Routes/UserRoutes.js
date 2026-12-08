
import express from "express";

// Import login and signup controller functions.
import {
  adminSignupController,
  adminLoginController,
  customerSignupController,
  customerLoginController,
  riderLoginController
} from "../Controller/UserController.js";

// Create an Express router.
const router = express.Router();


// ADMIN SIGNUP
// Receive admin details and create a new admin account.
router.post("/AdminSignup", adminSignupController);


// ADMIN LOGIN
// Receive admin email and password and check login details.
router.post("/AdminLogin", adminLoginController);


// CUSTOMER SIGNUP
// Receive customer details and create a new customer account.
router.post("/Signup", customerSignupController);


// CUSTOMER LOGIN
// Receive customer email and password and check login details.
router.post("/Login", customerLoginController);


// RIDER LOGIN
// Receive rider email and password and check login details.
router.post("/RiderLogin", riderLoginController);


// Export the router so it can be used in the main server file.
export default router;
