
import dotenv from "dotenv";

// Load environment variables from the .env file
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";

// Import route files for different BakeHouse features
import productRoutes from "./Routes/ProductRoutes.js";
import userRoutes from "./Routes/UserRoutes.js";
import orderRoutes from "./Routes/OrderRoutes.js";
import contactRoutes from "./Routes/ContactRoutes.js";
import CustomeCakeRoutes from "./Routes/CustomCakeRoutes.js";

// Create the Express application
const app = express();

// Allow frontend and backend to communicate
app.use(cors());

// Allow the server to receive JSON data from frontend
app.use(express.json());

// Connect different routes with their URL paths
app.use("/services", productRoutes);
app.use("/users", userRoutes);
app.use("/orders", orderRoutes);
app.use("/contacts", contactRoutes);
app.use("/customcakes", CustomeCakeRoutes);

// Set the server port from .env or use 3000 by default
const PORT = process.env.PORT || 3000;

// Connect to MongoDB and start the server
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    // Show message when database connection is successful
    console.log("Connected to MongoDB");

    // Start the server after database connection
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    // Show error if database connection fails
    console.error("Error connecting to MongoDB:", error.message);
  });

// Export the app so it can be used in other files
export default app;
