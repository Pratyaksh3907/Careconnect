const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Doctor = require("../models/Doctor");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    let account = await User.findOne({ email });
    let role = "user";

    if (!account) {
      account = await Doctor.findOne({ email });
      role = "doctor";
    }

    if (!account)
      return res.status(401).json({ message: "Invalid credentials" });

    const match = bcrypt.compareSync(password, account.password);
    if (!match)
      return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      {
        id: account._id,
        email: account.email,
        role: role,
        name: account.name,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login successful",
      role,
      token,
      user: {
        id: account._id,
        name: account.name,
        email: account.email,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
