const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const { authMiddleware, adminMiddleware } = require("../middleware/auth");

// Create a new order
router.post("/order", async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.status(201).json({ message: "Order placed successfully!", orderId: order._id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all orders (for user history or admin)
router.get("/orders", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Admin: Update order status
router.put("/admin/order/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    await Order.findByIdAndUpdate(req.params.id, { status });
    res.status(200).json({ message: "Order status updated successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
