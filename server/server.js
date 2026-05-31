// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// // const contactRoutes = require("./routes/contactRoutes");

// const app = express();

// app.use(cors());
// app.use(express.json());
// // app.use("/api/contact", contactRoutes);

// // Connect MongoDB
// mongoose.connect("mongodb://127.0.0.1:27017/hospitalDB")
//   .then(() => console.log("MongoDB Connected"))
//   .catch((err) => console.log(err));

// // Routes
// const authRoutes = require("./routes/authRoutes");
// app.use("/api/auth", authRoutes);

// app.listen(5000, () => {
//   console.log("Server running on port 5000");
// });






const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ✅ FIXED CORS
app.use(cors({
  origin: "http://127.0.0.1:5173"
}));

app.use(express.json());

// Routes
const contactRoutes = require("./routes/contactRoutes");
app.use("/api/contact", contactRoutes);

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

// MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/hospitalDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ✅ CHANGED PORT
app.listen(4000, () => {
  console.log("Server running on port 4000");
});