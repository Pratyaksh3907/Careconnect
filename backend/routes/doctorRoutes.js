const express = require("express");
const router = express.Router();
const { loginDoctor, importDoctorsFromCSV, getDoctorProfile } = require("../controllers/doctorController");
const doctorAuth = require("../middleware/doctorAuth");

// Login route
router.post("/login", loginDoctor);

// Import doctors route
router.get("/import", importDoctorsFromCSV);

// Get doctor profile
router.get("/me", doctorAuth, getDoctorProfile);

module.exports = router;
