
// Load environment variables from the .env file
import dotenv from "dotenv";
dotenv.config();

// Import required packages
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

// Import route files
import productRoutes from "./Routes/ProductRoutes.js";
import userRoutes from "./Routes/UserRoutes.js";
import orderRoutes from "./Routes/OrderRoutes.js";
import contactRoutes from "./Routes/ContactRoutes.js";
import CustomeCakeRoutes from './Routes/CustomCakeRoutes.js';

// Create the Express application
const app = express();

// Allow the frontend to communicate with the backend
app.use(cors());

// Convert incoming JSON data into a JavaScript object
app.use(express.json());


// Connect different routes with their URL paths
app.use("/services", productRoutes);
app.use("/users", userRoutes);
app.use("/orders", orderRoutes);
app.use("/contacts", contactRoutes);
app.use("/customcakes", CustomeCakeRoutes);

// Get the port number from .env or use 3000
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    // Show a message when the database is connected
    console.log("Connected to MongoDB");

    // Start the server after the database connection
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    // Show an error if the database connection fails
    console.error("Error connecting to MongoDB:", error.message);
  });

// Export the Express application
export default app;
