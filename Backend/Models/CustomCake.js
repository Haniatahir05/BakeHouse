import mongoose from "mongoose";

const customCakeSchema = new mongoose.Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  customerName: {
    type: String,
    required: true
  },

  flavor: {
    type: String,
    required: true
  },

  size: {
    type: String,
    required: true
  },

  frosting: {
    type: String,
    required: true
  },

  toppings: {
    type: String,
    default: ""
  },

  message: {
    type: String,
    default: ""
  },

  instructions: {
    type: String,
    default: ""
  },

  price: {
    type: Number
  }
});

const CustomCake = mongoose.model("CustomCake", customCakeSchema);

export default CustomCake;