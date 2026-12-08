
// Import Order model from Models/Order.js.
// This model connects the controller with the MongoDB orders collection.
import Order from "../Models/Order.js";


// ==========================================
// ADD ORDER
// ==========================================

// This controller receives the order request from the frontend.
// It is connected through OrderRoutes.js.
export const createOrderController = (req, res) => {

  // Receive order details sent by the frontend in req.body.
  // These values come from the PlaceOrder.jsx form.
  const {
    serviceId,
    quantity,
    deliveryAddress,
    phone,
    paymentMethod,
    totalAmount
  } = req.body;

  // Create a new order using the Order model.
  // customerId comes from req.user, which is set by authenticate middleware.
  const newOrder = new Order({
    customerId: req.user.id,
    serviceId,
    quantity,
    deliveryAddress,
    phone,
    paymentMethod,
    totalAmount
  });

  // Send the new order to MongoDB through the Order model.
  // MongoDB saves the order in the orders collection.
  newOrder.save()
    // If saved successfully, send a success response to the frontend.
    .then(() => res.status(201).send("Order placed successfully"))

    // If saving fails, send an error response to the frontend.
    .catch((error) =>
      res.status(500).send("Error placing order: " + error)
    );
};


// ==========================================
// VIEW ALL ORDERS
// ==========================================

// This controller receives a request to view all orders.
// It is connected through OrderRoutes.js.
export const viewOrdersController = (req, res) => {

  // Request all orders from MongoDB through the Order model.
  Order.find()
    .then((orders) =>

      // Send all fetched orders as JSON to the frontend.
      // These orders can be displayed on the Admin ManageOrders.jsx page.
      res.status(200).json(orders)
    )

    // If fetching fails, send an error response to the frontend.
    .catch((error) =>
      res.status(500).send("Error fetching orders: " + error)
    );
};


// ==========================================
// VIEW CUSTOMER ORDERS
// ==========================================

// This controller receives a request to view the logged-in customer's orders.
// It is connected through OrderRoutes.js.
export const viewCustomerOrdersController = (req, res) => {

  // Get only those orders from MongoDB whose customerId
  // matches the logged-in customer's ID.
  Order.find({ customerId: req.user.id })
    .then((orders) =>

      // Send the customer's orders to the frontend.
      // These orders can be displayed on CustomerPanel.jsx.
      res.status(200).json(orders)
    )

    // If fetching fails, send an error response to the frontend.
    .catch((error) =>
      res.status(500).send("Error fetching orders: " + error)
    );
};


// ==========================================
// VIEW RIDER ASSIGNED ORDERS
// ==========================================

// This controller receives a request to view orders assigned to a rider.
// It is connected through OrderRoutes.js.
export const viewAssignedOrdersController = (req, res) => {

  // Find orders in MongoDB where riderId matches the logged-in rider's ID.
  Order.find({ riderId: req.user.id })
    .then((orders) =>

      // Send the assigned orders to the frontend.
      // These orders can be displayed on AssignedOrders.jsx.
      res.status(200).json(orders)
    )

    // If fetching fails, send an error response to the frontend.
    .catch((error) =>
      res.status(500).send("Error fetching assigned orders: " + error)
    );
};


// ==========================================
// UPDATE ORDER STATUS
// ==========================================

// This controller receives a request to update an order's status.
// It is connected through OrderRoutes.js.
export const updateOrderStatusController = (req, res) => {

  // Get the order ID from the URL sent by the frontend.
  const { orderId } = req.params;

  // Get the new order status sent by the frontend in req.body.
  const { status } = req.body;

  // Find the specific order in MongoDB using its ID.
  Order.findById(orderId)
    .then((order) => {

      // Check whether the requested order exists in MongoDB.
      if (!order) {
        return res.status(404).send("Order not found");
      }

      // Check whether the logged-in rider is assigned to this order.
      // If the rider IDs do not match, deny access.
      if (req.user.role === "rider" && String(order.riderId) !== req.user.id) {
        return res.status(403).send("Access denied");
      }

      // Replace the old order status with the new status.
      order.status = status;

      // Save the updated order in MongoDB through the Order model.
      order.save()
        // If updated successfully, send a success response to the frontend.
        .then(() =>
          res.status(200).send("Order status updated successfully")
        )

        // If updating fails, send an error response to the frontend.
        .catch((error) =>
          res.status(500).send("Error updating order: " + error)
        );
    })

    // If finding the order fails, send an error response to the frontend.
    .catch((error) =>
      res.status(500).send("Error finding order: " + error)
    );
};


// ==========================================
// ASSIGN RIDER
// ==========================================

// This controller receives a request to assign a rider to an order.
// It is connected through OrderRoutes.js.
export const assignRiderController = (req, res) => {

  // Get the order ID from the URL sent by the frontend.
  const { orderId } = req.params;

  // Get the selected rider's ID from the frontend request body.
  const { riderId } = req.body;

  // Find the selected order in MongoDB using its ID.
  Order.findById(orderId)
    .then((order) => {

      // Check whether the order exists in MongoDB.
      if (!order) {
        return res.status(404).send("Order not found");
      }

      // Save the selected rider's ID in the order's riderId field.
      order.riderId = riderId;

      // Save the updated order in MongoDB through the Order model.
      order.save()
        // If rider assignment succeeds, send a response to the frontend.
        .then(() =>
          res.status(200).send("Rider assigned successfully")
        )

        // If saving fails, send an error response to the frontend.
        .catch((error) =>
          res.status(500).send("Error assigning rider: " + error)
        );
    })

    // If finding the order fails, send an error response to the frontend.
    .catch((error) =>
      res.status(500).send("Error finding order: " + error)
    );
};
