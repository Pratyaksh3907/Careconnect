// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const mongoose = require("mongoose");

// IMPORT ROUTES
const appointmentRoutes = require("./routes/appointmentRoutes");
const userRoutes = require("./routes/userRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const adminRoutes = require("./routes/adminRoutes");
const authRoutes = require("./routes/authRoutes");

// INIT APP
const app = express();
const PORT = process.env.PORT || 5000;

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// Auth routes
app.use("/api/auth", authRoutes);

// CONNECT MONGODB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));


// ----------------------------------------------
// CSV ROUTES (used by appointment booking page)
// ----------------------------------------------

// OLD: used for importing doctors (kept just in case)
app.get("/api/doctors-csv", (req, res) => {
  res.sendFile(path.join(__dirname, "data", "doctors.csv"));
});

// ⭐ NEW: This is what MakeAppointment.js fetches
app.get("/api/doctors", (req, res) => {
  res.sendFile(path.join(__dirname, "data", "doctors.csv"));
});


// ----------------------------------------------
// API ROUTES
// ----------------------------------------------
app.use("/api/appointments", appointmentRoutes);
app.use("/api/users", userRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/admin", adminRoutes);


// DEFAULT HOME ROUTE
app.get("/", (req, res) =>
  res.send("CareConnect Backend is Running with MongoDB + Doctors")
);

// START SERVER
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
