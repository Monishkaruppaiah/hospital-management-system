import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://127.0.0.1:4000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const text = await res.text();
      const data = text ? JSON.parse(text) : {};

      if (!res.ok) {
        console.error("Login failed:", data, res.status);
        setError(data.message || data.error || "Login failed. Please check your credentials.");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("userName", data.name || email);
      navigate("/");
      window.location.reload();
    } catch (err) {
      console.error("Login exception:", err);
      setError("Unable to login. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e3a8a] via-[#1e40af] to-[#0f766e] flex items-center justify-center relative overflow-hidden">
      <div className="absolute left-24 text-white max-w-lg">
        <h1 className="text-4xl font-bold mb-8">HospitalAI</h1>

        <h2 className="text-3xl font-semibold mb-6">Smart Healthcare Management</h2>

        <p className="text-lg mb-12 text-white/90 leading-relaxed">
          Manage appointments, billing, pharmacy, and patient care in one intelligent platform.
        </p>

        <div className="flex gap-6 mb-10">
          <div className="bg-white/20 backdrop-blur-md p-6 rounded-2xl w-36 text-center">
            <h3 className="text-2xl font-bold">50K+</h3>
            <p className="text-sm">Patients</p>
          </div>
          <div className="bg-white/20 backdrop-blur-md p-6 rounded-2xl w-36 text-center">
            <h3 className="text-2xl font-bold">500+</h3>
            <p className="text-sm">Doctors</p>
          </div>
          <div className="bg-white/20 backdrop-blur-md p-6 rounded-2xl w-36 text-center">
            <h3 className="text-2xl font-bold">1M+</h3>
            <p className="text-sm">Records</p>
          </div>
        </div>

        <div className="space-y-4 text-lg">
          <p>✔ AI Appointment Scheduling</p>
          <p>✔ Secure Billing System</p>
          <p>✔ Smart Pharmacy Integration</p>
        </div>
      </div>

      <div className="bg-white text-slate-900 w-[430px] rounded-3xl shadow-2xl p-10 relative z-10 ml-[520px]">
        <h2 className="text-3xl font-bold text-center mb-2 select-none">Welcome Back!</h2>
        <p className="text-center text-gray-500 mb-4 select-none">Sign in to continue</p>

        {error && <p className="text-center text-sm text-red-600 mb-4">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="mb-5">
            <label className="block mb-2 font-medium">Email Address</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Enter your email"
              required
              className="w-full bg-gray-100 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Enter your password"
              required
              className="w-full bg-gray-100 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex justify-between items-center mb-6 text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Remember me
            </label>
            <Link to="#" className="text-blue-600 hover:underline">Forgot Password?</Link>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white py-3 rounded-xl text-lg font-semibold hover:opacity-90 transition"
          >
            Sign In
          </button>
        </form>

        <div className="text-center mt-6 text-sm">
          Don’t have an account? <Link to="/register" className="text-blue-600 font-medium">Sign Up</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
