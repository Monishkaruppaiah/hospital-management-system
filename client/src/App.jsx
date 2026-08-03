

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Appointment from "./pages/Appointment";
import Billing from "./pages/Billing";
import Doctors from "./pages/Doctors";
import FoodOrder from "./pages/FoodOrder";
import Pharmacy from "./pages/Pharmacy";
import Dashboard from "./pages/Dashboard";
import Healthcare from "./pages/Healthcare";
// import LabTests from "/LabTests";
import LabTests from "./pages/LabTests";




function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/appointment" element={<Appointment />} />
        <Route path="/billing" element={<Billing />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/food" element={<FoodOrder />} />
        <Route path="/pharmacy" element={<Pharmacy />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/healthcare" element={<Healthcare />} />
        <Route path="/labtests" element={<LabTests />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;