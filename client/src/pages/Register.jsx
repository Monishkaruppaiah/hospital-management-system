import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const [role, setRole] = useState("patient");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:4000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });

      const text = await res.text();
      const data = text ? JSON.parse(text) : {};

      if (!res.ok) {
        console.error("Register failed:", data, res.status);
        setError(data.message || data.error || "Registration failed. Please try again.");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("userName", data.name || name);
      setSuccess("Registration successful. Redirecting...");
      setTimeout(() => {
        navigate("/");
        window.location.reload();
      }, 700);
    } catch (err) {
      console.error("Register exception:", err);
      setError("Unable to register. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e3a8a] via-[#1e40af] to-[#0f766e] flex items-center justify-center relative overflow-hidden">
      <div className="absolute left-20 text-white max-w-lg">
        <h1 className="text-4xl font-bold mb-6">HospitalAI</h1>
        <h2 className="text-3xl font-semibold mb-4">Where Healthcare Meets Innovation</h2>
        <p className="text-lg mb-10 text-white/90 leading-relaxed">
          Join thousands of patients and doctors using our smart healthcare platform.
        </p>

        <div className="flex gap-6 mb-10">
          <div className="bg-white/20 backdrop-blur-md p-5 rounded-xl w-32 text-center">
            <h3 className="text-xl font-bold">50K+</h3>
            <p className="text-sm">Patients</p>
          </div>
          <div className="bg-white/20 backdrop-blur-md p-5 rounded-xl w-32 text-center">
            <h3 className="text-xl font-bold">500+</h3>
            <p className="text-sm">Doctors</p>
          </div>
          <div className="bg-white/20 backdrop-blur-md p-5 rounded-xl w-32 text-center">
            <h3 className="text-xl font-bold">1M+</h3>
            <p className="text-sm">Records</p>
          </div>
        </div>

        <div className="space-y-3 text-lg">
          <p>✔ AI Appointment Scheduling</p>
          <p>✔ Secure Billing</p>
          <p>✔ Smart Pharmacy</p>
          <p>✔ 24/7 Support</p>
        </div>
      </div>

      <div className="bg-white text-slate-900 w-[420px] rounded-2xl shadow-xl p-8 relative z-10 ml-[480px]">
        <h2 className="text-2xl font-bold text-center mb-1 select-none">Create Account</h2>
        <p className="text-center text-gray-500 mb-6 text-sm select-none">Join HospitalAI today</p>

        {error && <p className="text-red-600 text-center mb-4 text-sm">{error}</p>}
        {success && <p className="text-emerald-600 text-center mb-4 text-sm">{success}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-3 mb-5">
            <button
              type="button"
              onClick={() => setRole("patient")}
              className={`flex-1 p-3 rounded-lg text-sm font-medium transition border ${
                role === "patient" ? "border-blue-600 bg-blue-50 text-blue-700" : "border-gray-200 bg-white text-gray-700"
              }`}
            >
              🧑‍⚕️ I’m a Patient
            </button>
            <button
              type="button"
              onClick={() => setRole("doctor")}
              className={`flex-1 p-3 rounded-lg text-sm font-medium transition border ${
                role === "doctor" ? "border-blue-600 bg-blue-50 text-blue-700" : "border-gray-200 bg-white text-gray-700"
              }`}
            >
              👨‍⚕️ I’m a Doctor
            </button>
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">Full Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Enter your full name"
              required
              className="w-full bg-gray-100 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">Email Address</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Enter your email"
              required
              className="w-full bg-gray-100 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Enter your password"
              required
              className="w-full bg-gray-100 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">Confirm Password</label>
            <input
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              type="password"
              placeholder="Confirm your password"
              required
              className="w-full bg-gray-100 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition"
          >
            Create Account
          </button>
        </form>

        <div className="text-center mt-4 text-sm">
          Already have an account? <Link to="/login" className="text-blue-600 font-medium">Sign In</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
