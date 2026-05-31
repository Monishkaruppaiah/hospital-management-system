const express = require("express");
const Doctor = require("../models/Doctor");

const router = express.Router();

router.post("/add", async (req, res) => {
  const doctor = await Doctor.create(req.body);
  res.json({ message: "Doctor Added Successfully", doctor });
});

router.get("/", async (req, res) => {
  const doctors = await Doctor.find();
  res.json(doctors);
});

module.exports = router;
