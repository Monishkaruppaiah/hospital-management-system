const Appointment = require("../models/Appointment");

const bookAppointment = async (req, res) => {
  try {
    const { doctor, date, time } = req.body;

    const appointment = await Appointment.create({
      patient: req.user.id,   // 👈 from token
      doctor,
      date,
      time,
      status: "Pending",
    });

    res.status(201).json({
      message: "Appointment Booked Successfully",
      appointment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { bookAppointment };
