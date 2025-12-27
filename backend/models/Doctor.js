// backend/models/Doctor.js
const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  field: { type: String },
  contactNumber: { type: String },
  information: { type: String },
  experience: { type: String },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // hashed
  role: { type: String, default: "doctor" },
}, { timestamps: true });

module.exports = mongoose.model("Doctor", doctorSchema);
