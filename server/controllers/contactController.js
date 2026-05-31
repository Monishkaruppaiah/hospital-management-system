const Contact = require("../models/Contact");

exports.sendMessage = async (req, res) => {
  try {
    console.log(req.body); // 👈 check incoming data

    const { name, email, mobile, message } = req.body;

    const newMessage = new Contact({
      name,
      email,
      mobile,
      message
    });

    await newMessage.save();

    res.json({ message: "Saved successfully ✅" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error ❌" });
  }
};