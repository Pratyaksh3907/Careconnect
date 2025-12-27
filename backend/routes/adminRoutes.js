const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Appointment = require("../models/Appointment");
const auth = require("../middleware/auth");
const admin = require("../middleware/adminAuth");

// Get all users
router.get("/users", auth, admin, async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
});

// Get all appointments
router.get("/appointments", auth, admin, async (req, res) => {
  const appointments = await Appointment.find();
  res.json(appointments);
});

// Delete user
router.delete("/users/:id", auth, admin, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
});

// Delete appointment
router.delete("/appointments/:id", auth, admin, async (req, res) => {
  await Appointment.findByIdAndDelete(req.params.id);
  res.json({ message: "Appointment deleted" });
});

module.exports = router;
