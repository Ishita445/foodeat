const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false },
  customerName: String,
  items: [{
    id: Number,
    name: String,
    price: Number,
    quantity: Number
  }],
  orderType: { type: String, enum: ["Takeaway", "Dine In"], default: "Takeaway" },
  subtotal: Number,
  tax: Number,
  serviceCharge: Number,
  totalAmount: Number,
  paymentMethod: String,
  status: { type: String, default: "Preparing Cuisine" } 
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
