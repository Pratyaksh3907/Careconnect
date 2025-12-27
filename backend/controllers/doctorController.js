// backend/controllers/doctorController.js
const path = require("path");
const fs = require("fs");
const csvParse = require("papaparse"); // use papaparse on backend (install with npm i papaparse)
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Doctor = require("../models/Doctor");

const JWT_SECRET = process.env.JWT_SECRET || "change_this_secret";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

// helper to generate email from name
const emailFromName = (name) =>
  `dr.${name.toLowerCase().replace(/[^a-z0-9]+/g, ".").replace(/(^\.|\.$)/g, "")}@careconnect.com`;

// 1) Import doctors from CSV (one-time / can be called multiple times - skip existing)
exports.importDoctorsFromCSV = async (req, res) => {
  try {
    const csvPath = path.join(__dirname, "../data/doctors.csv");
    if (!fs.existsSync(csvPath)) return res.status(404).json({ message: "doctors.csv not found" });

    const raw = fs.readFileSync(csvPath, "utf8");
    const parsed = csvParse.parse(raw, { header: true, skipEmptyLines: true });

    const created = [];
    for (const row of parsed.data) {
      // skip blank rows
      if (!row.Name) continue;

      const name = row.Name.trim();
      const email = emailFromName(name);
      const exists = await Doctor.findOne({ email });
      if (exists) continue;

      const defaultPassword = "doctor123"; // recommended to change
      const hashed = bcrypt.hashSync(defaultPassword, 10);

      const doc = await Doctor.create({
        name,
        field: row.Field || "",
        contactNumber: row["Contact Number"] || "",
        information: row.Information || "",
        experience: row.Experience || "",
        email,
        password: hashed,
      });

      created.push({ id: doc._id, name: doc.name, email, password: defaultPassword });
    }

    res.json({ message: "Import finished", created, count: created.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Import failed", error: err.message });
  }
};

// 2) Doctor login
exports.loginDoctor = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email and password required" });

    const doctor = await Doctor.findOne({ email });
    if (!doctor) return res.status(401).json({ message: "Invalid credentials" });

    const match = bcrypt.compareSync(password, doctor.password);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: doctor._id, role: doctor.role, email: doctor.email, name: doctor.name }, JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });

    res.json({ message: "Login successful", doctor: { id: doctor._id, name: doctor.name, email: doctor.email, field: doctor.field }, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// 3) Doctor profile (protected route)
exports.getDoctorProfile = async (req, res) => {
  try {
    const doc = await Doctor.findById(req.user.id).select("-password");
    if (!doc) return res.status(404).json({ message: "Doctor not found" });
    res.json(doc);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
