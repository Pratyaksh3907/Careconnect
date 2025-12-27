const express = require("express");
const router = express.Router();

const {
  addAppointment,
  getAppointments,
  updateAppointment,
  deleteAppointment,
} = require("../controllers/appointmentController");

// CREATE
router.post("/", addAppointment);

// READ
router.get("/", getAppointments);

// UPDATE
router.put("/:id", updateAppointment);

// DELETE
router.delete("/:id", deleteAppointment);

module.exports = router;
