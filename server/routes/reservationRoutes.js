const express = require("express");
const router = express.Router();
const Reservation = require("../models/Reservation");
const { authMiddleware, adminMiddleware } = require("../middleware/auth");

// Create Reservation
router.post("/reserve", async (req, res) => {
  try {
    const reservation = new Reservation(req.body);
    await reservation.save();

    res.status(201).json({ message: "Table Reserved successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Admin: Get All Reservations
router.get("/admin/reservations", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const data = await Reservation.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Admin: Update Reservation Status
router.put("/admin/reservation/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    await Reservation.findByIdAndUpdate(req.params.id, { status });
    res.json({ message: "Reservation status updated" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
