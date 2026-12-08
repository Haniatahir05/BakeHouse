
import express from "express";

// Import contact controller functions.
import {
  contactController,
  viewContactsController,
  getContactByIdController,
  deleteContactController
} from "../Controller/ContactController.js";

// Import middleware to check login and user role.
import { authenticate, authorize } from "../Middleware/auth.js";

// Create an Express router.
const router = express.Router();


// ADD CONTACT MESSAGE
// Allow customers or visitors to submit a contact message.
router.post("/Contact", contactController);


// VIEW ALL CONTACT MESSAGES
// First check the login token, then allow only admin to view messages.
router.get(
  "/Contact",
  authenticate,
  authorize("admin"),
  viewContactsController
);


// VIEW A SINGLE CONTACT MESSAGE
// Check login and admin role, then find the message using its ID.
router.get(
  "/Contact/:id",
  authenticate,
  authorize("admin"),
  getContactByIdController
);


// DELETE CONTACT MESSAGE
// Check login and admin role, then delete the selected message.
router.delete(
  "/Contact/:id",
  authenticate,
  authorize("admin"),
  deleteContactController
);


// Export the router so it can be used in the main server file.
export default router;
