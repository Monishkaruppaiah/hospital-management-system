const express = require("express");
const router = express.Router();   // 🔥 IMPORTANT LINE

const Contact = require("../models/Contact");

router.post("/send-message", async (req, res) => {
  try {

    console.log("DATA RECEIVED:", req.body);

    const { name, email, mobile, message } = req.body;

    const newMessage = new Contact({
      name,
      email,
      mobile,
      message
    });

    await newMessage.save();

    res.status(201).json({ message: "Message saved successfully" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;