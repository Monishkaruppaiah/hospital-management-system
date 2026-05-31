const express = require("express");
const Appointment = require("../models/Appointment");

const router = express.Router();

router.post("/book", async (req, res) => {
  const appointment = await Appointment.create(req.body);
  res.json({ message: "Appointment Booked", appointment });
});

router.get("/", async (req, res) => {
  const appointments = await Appointment.find()
    .populate("patient")
    .populate("doctor");

  res.json(appointments);
});

router.put("/update/:id", async (req, res) => {
  const appointment = await Appointment.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json({ message: "Updated", appointment });
});

module.exports = router;
