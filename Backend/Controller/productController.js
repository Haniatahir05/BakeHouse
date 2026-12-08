
import Product from "../Models/Product.js";

// ADD PRODUCT
export const productController = (req, res) => {

  // Get product details sent from the frontend.
  const {
    productId,
    productName,
    productDescription,
    price,
    image,
    isAvailable
  } = req.body;

  // Create a new product using the received details.
  const newProduct = new Product({
    productId,
    productName,
    productDescription,
    price,
    image,
    isAvailable
  });

  // Save the new product in the database.
  newProduct.save()
    .then(() => res.status(201).send("Product added successfully"))

    // Send an error message if saving fails.
    .catch((error) =>
      res.status(500).send("Error adding product: " + error)
    );
};


// VIEW PRODUCTS
export const viewProductsController = (req, res) => {

  // Get all products from the database.
  Product.find()
    .then((products) =>

      // Send all products to the frontend in JSON format.
      res.status(200).json(products)
    )

    // Send an error if products cannot be fetched.
    .catch((error) =>
      res.status(500).send(error)
    );
};


// UPDATE PRODUCT
export const editProductController = (req, res) => {

  // Get the product ID from the URL.
  const { productId } = req.params;

  // Get updated product details from the frontend.
  const {
    productName,
    productDescription,
    price,
    image,
    isAvailable
  } = req.body;

  // Find the product by ID and update its details.
  Product.findOneAndUpdate(
    { productId: productId },
    {
      productName,
      productDescription,
      price,
      image,
      isAvailable
    },

    // Return the updated product and check schema rules.
    { new: true, runValidators: true }
  )
    .then((product) => {

      // Check if the product exists.
      if (!product) {
        return res.status(404).send("Product not found");
      }

      // Send a success message after updating the product.
      res.status(200).send("Product updated successfully");
    })

    // Send an error if updating fails.
    .catch((error) =>
      res.status(500).send("Error updating product: " + error)
    );
};


// DELETE PRODUCT
export const deleteProductController = (req, res) => {

  // Get the product ID from the URL.
  const { productId } = req.params;

  // Find the product by ID and delete it from the database.
  Product.findOneAndDelete({ productId: productId })
    .then((product) => {

      // Check if the product exists.
      if (!product) {
        return res.status(404).send("Product not found");
      }

      // Send a success message after deleting the product.
      res.status(200).send("Product deleted successfully");
    })

    // Send an error if deleting fails.
    .catch((error) =>
      res.status(500).send("Error deleting product: " + error)
    );
};
