
import CustomCake from "../Models/CustomCake.js";

// ADD CUSTOM CAKE REQUEST
export const customCakeController = async (req, res) => {
  try {

    // Get custom cake details sent from the frontend.
    const {
      customerName,
      flavor,
      size,
      frosting,
      toppings,
      message,
      instructions,
      price
    } = req.body;

    // Create a new custom cake request with customer details.
    const newCustomCake = new CustomCake({

      // Get the logged-in customer's ID from the authentication middleware.
      customerId: req.user.id,

      // Store the customer's name.
      customerName,

      // Store the selected cake flavor.
      flavor,

      // Store the selected cake size.
      size,

      // Store the selected frosting.
      frosting,

      // Store toppings or an empty string if no toppings are selected.
      toppings: toppings || "",

      // Store the customer's cake message or an empty string.
      message: message || "",

      // Store additional instructions or an empty string.
      instructions: instructions || "",

      // Store the custom cake price.
      price
    });

    // Save the custom cake request in MongoDB.
    const savedCake = await newCustomCake.save();

    // Display the saved cake details in the backend console.
    console.log("Custom cake saved successfully:", savedCake);

    // Send a success response and saved cake data to the frontend.
    return res.status(201).json({
      success: true,
      message: "Custom cake request saved successfully",
      data: savedCake
    });

  } catch (error) {

    // Display the error message in the backend console.
    console.error("Error saving custom cake:", error.message);

    // Return 400 for validation errors and 500 for other errors.
    return res.status(
      error.name === "ValidationError" ? 400 : 500
    ).json({
      success: false,
      message: error.message
    });
  }
};


// VIEW ALL CUSTOM CAKE REQUESTS
export const viewCustomCakesController = async (req, res) => {
  try {

    // Get all custom cake requests from MongoDB.
    const cakes = await CustomCake.find();

    // Send all custom cake requests to the frontend.
    return res.status(200).json(cakes);

  } catch (error) {

    // Display the error message in the backend console.
    console.error("Error fetching custom cakes:", error.message);

    // Send an error response if requests cannot be fetched.
    return res.status(500).json({
      success: false,
      message: "Error fetching custom cake requests"
    });
  }
};
