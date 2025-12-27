// backend/controllers/appointmentController.js
const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");

// ADD APPOINTMENT
exports.addAppointment = async (req, res) => {
  try {
    // Try to find doctor by name (frontend sends doctor name)
    const { doctor: doctorName } = req.body;
    let doctorDoc = null;

    if (doctorName) {
      doctorDoc = await Doctor.findOne({ name: new RegExp("^" + doctorName.trim() + "$", "i") });
    }

    const payload = { ...req.body };
    if (doctorDoc) payload.doctorId = doctorDoc._id;
    const appointment = await Appointment.create(payload);

    res.status(201).json({
      message: "Appointment added successfully",
      appointment,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// GET ALL APPOINTMENTS
// If a doctor is logged in (req.user.role === 'doctor'), return only their appointments
exports.getAppointments = async (req, res) => {
  try {
    // req.user may be set by doctorAuth or admin auth; if doctor returns only their appointments
    if (req.user && req.user.role === "doctor") {
      const appointments = await Appointment.find({ doctorId: req.user.id });
      return res.json(appointments);
    }
    // otherwise return all (admin or frontend fetch will call /api/appointments)
    const appointments = await Appointment.find();
    res.json(appointments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// UPDATE & DELETE remain as you already added (use Appointment.findByIdAndUpdate / findByIdAndDelete)
exports.updateAppointment = async (req, res) => {
  try {
    const updated = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Update failed" });
  }
};

exports.deleteAppointment = async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ message: "Appointment deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
};
