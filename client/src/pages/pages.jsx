import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [role, setRole] = useState("patient");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex">

      {/* LEFT SIDE */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-blue-700 to-indigo-600 text-white flex-col justify-center px-16">

        <h1 className="text-4xl font-bold mb-4">
          HospitalCare
        </h1>

        <h2 className="text-3xl font-semibold mb-6">
          Where Healthcare Meets Technology
        </h2>

        <p className="text-lg mb-10 opacity-90">
          Join our smart hospital system to manage appointments,
          doctors, nurses, and patient records efficiently.
        </p>

        <div className="flex gap-6">
          <div className="bg-white/20 p-6 rounded-xl text-center">
            <h3 className="text-2xl font-bold">10K+</h3>
            <p className="text-sm">Registered Patients</p>
          </div>

          <div className="bg-white/20 p-6 rounded-xl text-center">
            <h3 className="text-2xl font-bold">500+</h3>
            <p className="text-sm">Doctors</p>
          </div>

          <div className="bg-white/20 p-6 rounded-xl text-center">
            <h3 className="text-2xl font-bold">200+</h3>
            <p className="text-sm">Nurses</p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-gray-50 p-8">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">

          <h2 className="text-3xl font-bold text-center mb-2">
            Create Account
          </h2>
          <p className="text-center text-gray-500 mb-6">
            Start your journey with HospitalCare
          </p>

          {/* ROLE SELECT */}
          <div className="flex gap-4 mb-6">

            {["patient", "doctor", "nurse"].map((type) => (
              <div
                key={type}
                onClick={() => setRole(type)}
                className={`flex-1 cursor-pointer border rounded-xl p-4 text-center transition 
                  ${role === type 
                    ? "border-blue-600 bg-blue-50 shadow-md" 
                    : "border-gray-200 hover:border-blue-400"
                  }`}
              >
                <p className="font-semibold capitalize">{type}</p>
              </div>
            ))}

          </div>

          {/* FORM */}
          <form className="space-y-4">

            <div className="flex gap-3">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                onChange={handleChange}
                className="w-1/2 border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                onChange={handleChange}
                className="w-1/2 border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              onChange={handleChange}
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="submit"
              className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
            >
              Register as {role}
            </button>

          </form>

          <p className="text-sm text-center mt-6">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-blue-600 cursor-pointer"
            >
              Login
            </span>
          </p>

        </div>
      </div>

    </div>
  );
}

export default Register;