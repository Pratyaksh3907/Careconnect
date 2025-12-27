// backend/models/Appointment.js
const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  userName: String,
  userEmail: String,
  phone: String,
  date: String,
  time: String,
  department: String,
  doctor: String,      // name string
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", default: null },
  message: String,
}, { timestamps: true });

module.exports = mongoose.model("Appointment", appointmentSchema);
