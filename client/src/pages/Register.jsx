


// import { useState } from "react";
// import { Link } from "react-router-dom";

// const Register = () => {
//   const [role, setRole] = useState("patient");

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#1e3a8a] via-[#1e40af] to-[#0f766e] flex items-center justify-center relative overflow-hidden">

//       {/* LEFT CONTENT */}
//       <div className="absolute left-24 text-white max-w-lg">
//         <h1 className="text-4xl font-bold mb-8">HospitalAI</h1>

//         <h2 className="text-3xl font-semibold mb-6">
//           Where Healthcare Meets Innovation
//         </h2>

//         <p className="text-lg mb-12 text-white/90 leading-relaxed">
//           Join thousands of patients and doctors using our smart
//           healthcare platform.
//         </p>

//         {/* Stats */}
//         <div className="flex gap-6 mb-10">
//           <div className="bg-white/20 backdrop-blur-md p-6 rounded-2xl w-36 text-center">
//             <h3 className="text-2xl font-bold">50K+</h3>
//             <p className="text-sm">Patients</p>
//           </div>

//           <div className="bg-white/20 backdrop-blur-md p-6 rounded-2xl w-36 text-center">
//             <h3 className="text-2xl font-bold">500+</h3>
//             <p className="text-sm">Doctors</p>
//           </div>

//           <div className="bg-white/20 backdrop-blur-md p-6 rounded-2xl w-36 text-center">
//             <h3 className="text-2xl font-bold">1M+</h3>
//             <p className="text-sm">Records</p>
//           </div>
//         </div>

//         <div className="space-y-4 text-lg">
//           <p>✔ AI Appointment Scheduling</p>
//           <p>✔ Secure Billing</p>
//           <p>✔ Smart Pharmacy</p>
//           <p>✔ 24/7 Support</p>
//         </div>
//       </div>

//       {/* REGISTER CARD */}
//       <div className="bg-white w-[460px] rounded-3xl shadow-2xl p-10 relative z-10 ml-[550px]">

//         <h2 className="text-3xl font-bold text-center mb-2">
//           Create Account
//         </h2>

//         <p className="text-center text-gray-500 mb-8">
//           Join HospitalAI today
//         </p>

//         {/* ROLE SELECTION */}
//         <div className="flex gap-4 mb-6">
//           <div
//             onClick={() => setRole("patient")}
//             className={`flex-1 p-4 rounded-xl text-center cursor-pointer border-2 transition ${
//               role === "patient"
//                 ? "border-blue-600 bg-blue-50"
//                 : "border-gray-200"
//             }`}
//           >
//             🧑‍⚕️ I’m a Patient
//           </div>

//           <div
//             onClick={() => setRole("doctor")}
//             className={`flex-1 p-4 rounded-xl text-center cursor-pointer border-2 transition ${
//               role === "doctor"
//                 ? "border-blue-600 bg-blue-50"
//                 : "border-gray-200"
//             }`}
//           >
//             👨‍⚕️ I’m a Doctor
//           </div>
//         </div>

//         {/* FORM */}
//         <div className="mb-4">
//           <label className="block mb-2 font-medium">Full Name</label>
//           <input
//             type="text"
//             placeholder="Enter your full name"
//             className="w-full bg-gray-100 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>

//         <div className="mb-4">
//           <label className="block mb-2 font-medium">Email Address</label>
//           <input
//             type="email"
//             placeholder="Enter your email"
//             className="w-full bg-gray-100 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>

//         <div className="mb-4">
//           <label className="block mb-2 font-medium">Password</label>
//           <input
//             type="password"
//             placeholder="Enter your password"
//             className="w-full bg-gray-100 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>

//         <div className="mb-6">
//           <label className="block mb-2 font-medium">
//             Confirm Password
//           </label>
//           <input
//             type="password"
//             placeholder="Confirm your password"
//             className="w-full bg-gray-100 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>

//         <button className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white py-3 rounded-xl text-lg font-semibold hover:opacity-90 transition">
//           Create Account
//         </button>

//         <div className="text-center mt-6 text-sm">
//           Already have an account?{" "}
//           <Link to="/login" className="text-blue-600 font-medium">
//             Sign In
//           </Link>
//         </div>

//       </div>

//     </div>
//   );
// };

// export default Register;








import { useState } from "react";
import { Link } from "react-router-dom";

const Register = () => {
  const [role, setRole] = useState("patient");

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e3a8a] via-[#1e40af] to-[#0f766e] flex items-center justify-center relative overflow-hidden">

      {/* LEFT SIDE CONTENT */}
      <div className="absolute left-20 text-white max-w-lg">

        <h1 className="text-4xl font-bold mb-6">HospitalAI</h1>

        <h2 className="text-3xl font-semibold mb-4">
          Where Healthcare Meets Innovation
        </h2>

        <p className="text-lg mb-10 text-white/90 leading-relaxed">
          Join thousands of patients and doctors using our smart
          healthcare platform.
        </p>

        {/* STATS */}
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

        {/* FEATURES */}
        <div className="space-y-3 text-lg">
          <p>✔ AI Appointment Scheduling</p>
          <p>✔ Secure Billing</p>
          <p>✔ Smart Pharmacy</p>
          <p>✔ 24/7 Support</p>
        </div>
      </div>

      {/* REGISTER CARD */}
      <div className="bg-white w-[420px] rounded-2xl shadow-xl p-8 relative z-10 ml-[480px]">

        <h2 className="text-2xl font-bold text-center mb-1">
          Create Account
        </h2>

        <p className="text-center text-gray-500 mb-6 text-sm">
          Join HospitalAI today
        </p>

        {/* ROLE SELECTION */}
        <div className="flex gap-3 mb-5">
          <div
            onClick={() => setRole("patient")}
            className={`flex-1 p-3 rounded-lg text-center cursor-pointer border transition text-sm ${
              role === "patient"
                ? "border-blue-600 bg-blue-50"
                : "border-gray-200"
            }`}
          >
            🧑‍⚕️ I’m a Patient
          </div>

          <div
            onClick={() => setRole("doctor")}
            className={`flex-1 p-3 rounded-lg text-center cursor-pointer border transition text-sm ${
              role === "doctor"
                ? "border-blue-600 bg-blue-50"
                : "border-gray-200"
            }`}
          >
            👨‍⚕️ I’m a Doctor
          </div>
        </div>

        {/* FORM FIELDS */}
        <div className="mb-3">
          <label className="block mb-1 text-sm font-medium">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Enter your full name"
            className="w-full bg-gray-100 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-3">
          <label className="block mb-1 text-sm font-medium">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full bg-gray-100 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-3">
          <label className="block mb-1 text-sm font-medium">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter your password"
            className="w-full bg-gray-100 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-5">
          <label className="block mb-1 text-sm font-medium">
            Confirm Password
          </label>
          <input
            type="password"
            placeholder="Confirm your password"
            className="w-full bg-gray-100 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* BUTTON */}
        <button className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition">
          Create Account
        </button>

        <div className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-medium">
            Sign In
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Register;