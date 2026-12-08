
import User from "../Models/User.js"; // Import User model to communicate with the MongoDB Users collection.
import bcrypt from "bcryptjs"; // Import bcrypt to hash and compare passwords.
import { signAccessToken } from "../utils/tokens.js"; // Import function that creates JWT access tokens.

// ADMIN SIGNUP
// Flow: AdminSignup.jsx → Api.js → UserRoutes.js → adminSignupController → User.js → MongoDB.
export const adminSignupController = async (req, res) => {

  // Get admin details sent from the frontend through req.body.
  const {
    fullName,
    email,
    phone,
    password
  } = req.body;

  // Convert the password into a secure hashed password.
  const passwordHash = await bcrypt.hash(password, 10);

  // Create a new admin user with the admin role using the User model.
  const newAdmin = new User({
    fullName,
    email,
    phone,
    password: passwordHash,
    role: "admin"
  });

  // Save the new admin document in the MongoDB Users collection.
  newAdmin.save()
    // Send the success response back to the frontend.
    .then(() => res.status(201).send("Admin added successfully"))

    // Send an error response if saving fails.
    .catch((error) =>
      res.status(500).send("Error adding admin: " + error)
    );
};


// ADMIN LOGIN
// Flow: AdminLogin.jsx → Api.js → UserRoutes.js → adminLoginController → User.js → MongoDB.
export const adminLoginController = async (req, res) => {

  // Get email and password sent by the frontend.
  const {
    email,
    password
  } = req.body;

  try {

    // Check that email and password are valid strings.
    if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // Remove extra spaces and convert email to lowercase.
    const normalizedEmail = email.trim().toLowerCase();

    // Search for the user in MongoDB through the User model.
    const user = await User.findOne({ email: normalizedEmail });

    // Stop login if no account is found.
    if (!user) {
      return res.status(401).json({ message: "No account was found for this email" });
    }

    // Allow only admin accounts to use the admin login page.
    if (user.role !== "admin") {
      return res.status(403).json({ message: "This account is not authorized for admin login" });
    }

    // Compare the entered password with the hashed password stored in MongoDB.
    if (!(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Incorrect password" });
    }

    // Generate an admin JWT using the function imported from utils/tokens.js.
    const accessToken = signAccessToken({
      _id: user._id,
      role: user.role
    });

    // Send the token and success message back to AdminLogin.jsx.
    return res.status(200).json({
      message: "Login successful",
      accessToken
    });

  } catch (error) {
    // Display the actual error in the backend terminal.
    console.error("Admin login failed:", error.message);

    // Send an error response to the frontend.
    return res.status(500).json({ message: "Admin login could not be completed. Check the server configuration and try again." });
  }
};


// CUSTOMER SIGNUP
// Flow: Register.jsx → Api.js → UserRoutes.js → customerSignupController → User.js → MongoDB.
export const customerSignupController = async (req, res) => {
  try {

    // Get customer details sent from the frontend through req.body.
    const {
      fullName,
      email,
      phone,
      password
    } = req.body;

    // Search MongoDB to check whether this email is already registered.
    const existingCustomer = await User.findOne({ email });

    // Stop registration if the email already exists.
    if (existingCustomer) {
      return res.status(409).json({
        message: "This email is already registered. Please log in."
      });
    }

    // Hash the customer's password before saving it.
    const passwordHash = await bcrypt.hash(password, 10);

    // Create a customer record in the MongoDB Users collection.
    await User.create({
      fullName,
      email,
      phone,
      password: passwordHash,
      role: "customer"
    });

    // Send the registration success response back to Register.jsx.
    return res.status(201).send("Customer added successfully");

  } catch (error) {

    // Send an error response if registration fails.
    return res.status(500).send("Error adding customer: " + error);
  }
};


// CUSTOMER LOGIN
// Flow: Login.jsx → Api.js → UserRoutes.js → customerLoginController → User.js → MongoDB.
export const customerLoginController = async (req, res) => {
  try {

    // Get customer email and password from the frontend.
    const {
      email,
      password
    } = req.body;

    // Find the customer account in MongoDB using email and role.
    const customer = await User.findOne({
      email,
      role: "customer"
    });

    // Check whether the customer exists and the password matches.
    if (!customer || !(await bcrypt.compare(password, customer.password))) {

      // Send an error response to the frontend if credentials are incorrect.
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Generate a JWT access token for the customer.
    const accessToken = signAccessToken({
      _id: customer._id,
      role: "customer"
    });

    // Send the token back to Login.jsx after successful login.
    return res.status(200).json({
      message: "Login successful",
      accessToken
    });

  } catch (error) {

    // Send a server error response to the frontend.
    return res.status(500).json({ message: "Server error" });
  }
};


// DELIVERY RIDER LOGIN
// Flow: RiderLogin.jsx → Api.js → UserRoutes.js → riderLoginController → User.js → MongoDB.
export const riderLoginController = async (req, res) => {
  try {

    // Get rider email and password from the frontend.
    const {
      email,
      password
    } = req.body;

    // Find the rider account in MongoDB using email and role.
    const rider = await User.findOne({
      email,
      role: "rider"
    });

    // Check whether the rider exists and the password matches.
    if (!rider || !(await bcrypt.compare(password, rider.password))) {

      // Send an error response if the credentials are incorrect.
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Generate a JWT access token for the rider.
    const accessToken = signAccessToken({
      _id: rider._id,
      role: "rider"
    });

    // Send the token back to RiderLogin.jsx after successful login.
    return res.status(200).json({
      message: "Login successful",
      accessToken
    });

  } catch (error) {

    // Send a server error response to the frontend.
    return res.status(500).json({ message: "Server error" });
  }
};
