

// import { Link } from "react-router-dom";

// const Login = () => {
//   return (
//     <div className="min-h-screen flex">

//       {/* LEFT SIDE */}
//       <div className="hidden md:flex w-1/2 bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 text-white flex-col justify-center px-16 relative">

//         <h1 className="text-4xl font-bold mb-6">HospitalAI</h1>

//         <h2 className="text-3xl font-semibold mb-4">
//           Smart Healthcare Management
//         </h2>

//         <p className="text-lg mb-10 text-white/90">
//           Manage appointments, billing, pharmacy, and patient care
//           in one intelligent platform.
//         </p>

//         {/* Stats */}
//         <div className="flex gap-6 mb-10">
//           <div className="bg-white/20 p-6 rounded-xl text-center w-32">
//             <h3 className="text-2xl font-bold">50K+</h3>
//             <p className="text-sm">Patients</p>
//           </div>

//           <div className="bg-white/20 p-6 rounded-xl text-center w-32">
//             <h3 className="text-2xl font-bold">500+</h3>
//             <p className="text-sm">Doctors</p>
//           </div>

//           <div className="bg-white/20 p-6 rounded-xl text-center w-32">
//             <h3 className="text-2xl font-bold">1M+</h3>
//             <p className="text-sm">Records</p>
//           </div>
//         </div>

//         {/* Features */}
//         <ul className="space-y-4 text-lg">
//           <li>✔ AI Appointment Scheduling</li>
//           <li>✔ Secure Billing System</li>
//           <li>✔ Smart Pharmacy Integration</li>
//         </ul>

//       </div>

//       {/* RIGHT SIDE LOGIN CARD */}
//       <div className="flex w-full md:w-1/2 justify-center items-center bg-gray-100 p-6">

//         <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-10">

//           <h2 className="text-3xl font-bold text-center mb-2">
//             Welcome Back!
//           </h2>

//           <p className="text-center text-gray-500 mb-8">
//             Sign in to continue
//           </p>

//           {/* Email */}
//           <div className="mb-5">
//             <label className="block mb-2 font-medium">
//               Email Address
//             </label>
//             <input
//               type="email"
//               placeholder="Enter your email"
//               className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-400 outline-none"
//             />
//           </div>

//           {/* Password */}
//           <div className="mb-3">
//             <label className="block mb-2 font-medium">
//               Password
//             </label>
//             <input
//               type="password"
//               placeholder="Enter your password"
//               className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-400 outline-none"
//             />
//           </div>

//           {/* Remember + Forgot */}
//           <div className="flex justify-between items-center mb-6 text-sm">
//             <label className="flex items-center gap-2">
//               <input type="checkbox" />
//               Remember me
//             </label>

//             <Link to="#" className="text-purple-600 hover:underline">
//               Forgot Password?
//             </Link>
//           </div>

//           {/* Button */}
//           <button className="w-full bg-gradient-to-r from-orange-500 to-purple-600 text-white py-3 rounded-xl text-lg font-semibold hover:opacity-90 transition">
//             Sign In
//           </button>

//           <div className="text-center mt-6 text-sm">
//             Don’t have an account?{" "}
//             <Link to="/register" className="text-purple-600 font-medium">
//               Sign Up
//             </Link>
//           </div>

//         </div>
//       </div>

//     </div>
//   );
// };

// export default Login;


import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e3a8a] via-[#1e40af] to-[#0f766e] flex items-center justify-center relative overflow-hidden">

      {/* LEFT CONTENT */}
      <div className="absolute left-24 text-white max-w-lg">
        <h1 className="text-4xl font-bold mb-8">HospitalAI</h1>

        <h2 className="text-3xl font-semibold mb-6">
          Smart Healthcare Management
        </h2>

        <p className="text-lg mb-12 text-white/90 leading-relaxed">
          Manage appointments, billing, pharmacy, and patient
          care in one intelligent platform.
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

      {/* LOGIN CARD */}
      <div className="bg-white w-[430px] rounded-3xl shadow-2xl p-10 relative z-10 ml-[520px]">

        <h2 className="text-3xl font-bold text-center mb-2">
          Welcome Back!
        </h2>

        <p className="text-center text-gray-500 mb-8">
          Sign in to continue
        </p>

        <div className="mb-5">
          <label className="block mb-2 font-medium">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full bg-gray-100 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter your password"
            className="w-full bg-gray-100 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex justify-between items-center mb-6 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Remember me
          </label>

          <Link to="#" className="text-blue-600 hover:underline">
            Forgot Password?
          </Link>
        </div>

        <button className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white py-3 rounded-xl text-lg font-semibold hover:opacity-90 transition">
          Sign In
        </button>

        <div className="text-center mt-6 text-sm">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-600 font-medium">
            Sign Up
          </Link>
        </div>

      </div>

    </div>
  );
};

export default Login;