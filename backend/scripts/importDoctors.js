require("dotenv").config();
const mongoose = require("mongoose");
const fs = require("fs");
const csv = require("csv-parser");
const bcrypt = require("bcryptjs");
const Doctor = require("../models/Doctor");

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Mongo Connected"))
  .catch(err => console.log(err));

let doctors = [];

fs.createReadStream("data/doctors.csv")
  .pipe(csv())
  .on("data", (row) => {
    const name = row.Name.trim();

    // Auto-generate email
    const email = name.toLowerCase().replace(/ /g, ".") + "@careconnect.com";

    // Auto password (phone number)
    const password = bcrypt.hashSync(row["Contact Number"], 10);

    doctors.push({
      name,
      email,
      password,
      department: row.Field,
      phone: row["Contact Number"]
    });
  })
  .on("end", async () => {
    await Doctor.insertMany(doctors);
    console.log("Doctors Imported Successfully!");
    mongoose.connection.close();
  });
