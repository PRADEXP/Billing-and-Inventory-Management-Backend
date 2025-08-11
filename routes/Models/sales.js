const mongoose = require('mongoose');

// Define schema for each product in an order
const ProductSchema = new mongoose.Schema({
  productId: {
    type: String,
    required: true
  },
  productName: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  totalPrice: {
    type: Number,
    required: true
  }
}, { _id: false }); // Disable _id for product subdocuments

// Define schema for the whole order
const OrderSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  products: {
    type: [ProductSchema],  // Array of product subdocuments
    required: true
  },
  totalAmount: {
    type: Number,
    required: true
  },
  date: {
    type: String
  },
  paidBy: {
    type: String,
    required: true
  }
});

// Export the Order model
module.exports = mongoose.model('Order', OrderSchema);
