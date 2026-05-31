import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { doctorsData, specializations } from "./Doctors";

function Appointment() {
  const location = useLocation();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    patientName: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    department: "",
    doctor: "",
    date: "",
    time: "",
    consultationType: "in-person",
    symptoms: "",
  });

  useEffect(() => {
    if (location.state?.selectedDepartment || location.state?.selectedDoctor) {
      setFormData(prev => ({
        ...prev,
        department: location.state.selectedDepartment || "",
        doctor: location.state.selectedDoctor || ""
      }));
    }
  }, [location.state]);

  const doctorsByDept = {};
  specializations.forEach(spec => {
    if (spec !== "All Specialties") {
      doctorsByDept[spec] = doctorsData
        .filter(doc => doc.specialization === spec)
        .map(doc => doc.name);
    }
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "department" ? { doctor: "" } : {}) // reset doctor when dept changes
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.patientName || !formData.phone || !formData.department || !formData.doctor || !formData.date || !formData.time) {
      alert("Please fill all required fields");
      return;
    }

    console.log("Appointment Data: ", formData);
    
    navigate('/billing', {
      state: {
        patientName: formData.patientName,
        services: [
          { 
            service: `Consultation (${formData.consultationType}) - ${formData.doctor}`, 
            price: formData.consultationType === "video" ? 800 : 1200 
          }
        ]
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 font-sans">
      {/* Header & Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-teal-800 text-white relative overflow-hidden">
         {/* Decorative Background Elements */}
         <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
         <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-300 opacity-10 rounded-full blur-3xl transform translate-x-1/4 translate-y-1/4 pointer-events-none"></div>

        {/* Top Navbar */}
        <nav className="relative z-20 flex justify-between items-center px-12 py-6 max-w-7xl mx-auto">
          <h1 className="text-2xl text-white font-bold">Aura Health</h1>

          <div className="text-white hidden md:flex space-x-8">
            <Link to="/" className="hover:text-gray-300 transition-colors">Home</Link>
            <Link to="/appointment" className="text-teal-300 border-b-2 border-teal-300 pb-1">Appointment</Link>
            <Link to="/billing" className="hover:text-gray-300 transition-colors">Billing</Link>
            <Link to="/doctors" className="hover:text-gray-300 transition-colors">Doctors</Link>
            <Link to="/pharmacy" className="hover:text-gray-300 transition-colors">Pharmacy</Link>
          </div>

          <Link
            to="/login"
            className="bg-white text-blue-900 px-6 py-2 rounded-full font-semibold hover:bg-gray-200 transition"
          >
            Login
          </Link>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 py-12 px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Book Your Appointment</h1>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            Schedule your consultation with our expert doctors. Fill in the details below and we will confirm your appointment instantly.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 grid lg:grid-cols-3 gap-8">
        
        {/* Form Container */}
        <div className="lg:col-span-2 bg-white shadow-xl rounded-2xl p-8 border border-gray-100 relative z-10 hover:shadow-2xl transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-6 border-b pb-4">
             <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xl">
                 👤
             </div>
            <h2 className="text-2xl font-bold text-gray-800">Patient Information</h2>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Personal Details Section */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 font-semibold text-gray-700">Full Name *</label>
                <input
                  type="text"
                  name="patientName"
                  value={formData.patientName}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-teal-500 outline-none transition bg-gray-50 focus:bg-white"
                />
              </div>
              <div>
                <label className="block mb-2 font-semibold text-gray-700">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+1 (555) 000-0000"
                  className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-teal-500 outline-none transition bg-gray-50 focus:bg-white"
                />
              </div>
              <div>
                <label className="block mb-2 font-semibold text-gray-700">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-teal-500 outline-none transition bg-gray-50 focus:bg-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2 font-semibold text-gray-700">Age</label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    placeholder="e.g. 30"
                    className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-teal-500 outline-none transition bg-gray-50 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block mb-2 font-semibold text-gray-700">Gender</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-teal-500 outline-none transition bg-gray-50 focus:bg-white"
                  >
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 mb-6 border-b pb-4 pt-4">
             <div className="w-10 h-10 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center text-xl">
                 📅
             </div>
            <h2 className="text-2xl font-bold text-gray-800">Appointment Details</h2>
            </div>
            
            {/* Appointment Section */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 font-semibold text-gray-700">Department *</label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-teal-500 outline-none transition bg-gray-50 focus:bg-white"
                >
                  <option value="">Choose Department</option>
                  {Object.keys(doctorsByDept).map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-2 font-semibold text-gray-700">Doctor *</label>
                <select
                  name="doctor"
                  value={formData.doctor}
                  onChange={handleInputChange}
                  disabled={!formData.department}
                  className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-teal-500 outline-none transition disabled:bg-gray-200 disabled:cursor-not-allowed bg-gray-50 focus:bg-white"
                >
                  <option value="">Choose Doctor</option>
                  {formData.department && doctorsByDept[formData.department].map(doc => (
                    <option key={doc} value={doc}>{doc}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-2 font-semibold text-gray-700">Consultation Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-teal-500 outline-none transition bg-gray-50 focus:bg-white"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold text-gray-700">Preferred Time *</label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-teal-500 outline-none transition bg-gray-50 focus:bg-white"
                />
              </div>
            </div>

            {/* Consulation Type & Symptoms */}
            <div className="bg-blue-50 p-5 rounded-xl border border-blue-100">
              <label className="block mb-3 font-semibold text-gray-800">Consultation Type</label>
              <div className="flex gap-6">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="consultationType"
                    value="in-person"
                    checked={formData.consultationType === "in-person"}
                    onChange={handleInputChange}
                    className="w-5 h-5 text-teal-600 focus:ring-teal-500 border-gray-300"
                  />
                  <span className="text-gray-700 font-medium">In-Person Visit</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="consultationType"
                    value="video"
                    checked={formData.consultationType === "video"}
                    onChange={handleInputChange}
                    className="w-5 h-5 text-teal-600 focus:ring-teal-500 border-gray-300"
                  />
                  <span className="text-gray-700 font-medium">Video Consultation</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block mb-2 font-semibold text-gray-700">Symptoms / Medical Notes</label>
              <textarea
                name="symptoms"
                rows="4"
                value={formData.symptoms}
                onChange={handleInputChange}
                placeholder="Briefly describe your symptoms or reason for visit..."
                className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-teal-500 outline-none transition resize-none bg-gray-50 focus:bg-white"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-700 to-teal-600 hover:from-blue-800 hover:to-teal-700 text-white font-bold text-lg py-4 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl flex items-center justify-center gap-2"
            >
              <span>Confirm Appointment</span>
              <span>→</span>
            </button>
          </form>
        </div>

        {/* Info Sidebar */}
        <div className="space-y-6">

          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 relative z-10 hover:shadow-2xl transition-shadow duration-300">
            <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
               <span>🕒</span> Working Hours
            </h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex justify-between border-b pb-2"><span>Mon - Fri</span> <span className="font-semibold">08:00 AM - 08:00 PM</span></li>
              <li className="flex justify-between border-b pb-2"><span>Saturday</span> <span className="font-semibold">09:00 AM - 06:00 PM</span></li>
              <li className="flex justify-between pb-1"><span>Sunday</span> <span className="font-semibold text-red-500">Emergency Only</span></li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-teal-500 to-blue-600 p-8 rounded-2xl shadow-xl text-white transform transition-transform hover:scale-105 duration-300">
            <h3 className="text-xl font-bold mb-2">Emergency Cases</h3>
            <p className="mb-6 text-sm opacity-90">Please feel free to contact our friendly reception staff with any general or medical enquiry.</p>
            <div className="flex items-center gap-4 bg-white/20 p-4 rounded-xl backdrop-blur-sm border border-white/30">
              <div className="text-3xl">📞</div>
              <div>
                <p className="text-sm opacity-80 uppercase tracking-wider font-semibold">Call us now</p>
                <p className="text-xl font-bold">+1 (800) 123-4567</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 flex flex-col items-center text-center hover:shadow-2xl transition-shadow duration-300">
             <div className="w-20 h-20 bg-blue-50 border-4 border-blue-100 rounded-full flex items-center justify-center text-blue-600 text-4xl mb-4">
                🏥
             </div>
             <h3 className="text-lg font-bold text-gray-800">Premium Care</h3>
             <p className="text-gray-500 text-sm mt-2">Access to state-of-the-art facilities and experienced medical professionals for your wellbeing.</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Appointment;













// import { useState } from "react";

// function Appointment() {
//   const [doctor, setDoctor] = useState("");
//   const [date, setDate] = useState("");
//   const [time, setTime] = useState("");
//   const [symptoms, setSymptoms] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!doctor || !date || !time) {
//       alert("Please fill all required fields");
//       return;
//     }

//     alert("Appointment Booked Successfully!");

//     console.log({
//       doctor,
//       date,
//       time,
//       symptoms,
//     });

//     // Later we connect backend here
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
//       <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-2xl">
//         <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
//           Book an Appointment
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-5">

//           {/* Doctor Selection */}
//           <div>
//             <label className="block mb-2 font-medium">
//               Select Doctor *
//             </label>
//             <select
//               value={doctor}
//               onChange={(e) => setDoctor(e.target.value)}
//               className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
//             >
//               <option value="">Choose Doctor</option>
//               <option value="Dr. Kumar - Cardiology">
//                 Dr. Kumar - Cardiology
//               </option>
//               <option value="Dr. Priya - Neurology">
//                 Dr. Priya - Neurology
//               </option>
//               <option value="Dr. Arjun - Orthopedics">
//                 Dr. Arjun - Orthopedics
//               </option>
//             </select>
//           </div>

//           {/* Date */}
//           <div>
//             <label className="block mb-2 font-medium">
//               Select Date *
//             </label>
//             <input
//               type="date"
//               value={date}
//               onChange={(e) => setDate(e.target.value)}
//               className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
//             />
//           </div>

//           {/* Time */}
//           <div>
//             <label className="block mb-2 font-medium">
//               Select Time *
//             </label>
//             <input
//               type="time"
//               value={time}
//               onChange={(e) => setTime(e.target.value)}
//               className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
//             />
//           </div>

//           {/* Symptoms */}
//           <div>
//             <label className="block mb-2 font-medium">
//               Symptoms / Notes
//             </label>
//             <textarea
//               rows="4"
//               value={symptoms}
//               onChange={(e) => setSymptoms(e.target.value)}
//               placeholder="Describe your problem..."
//               className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
//             ></textarea>
//           </div>

//           {/* Submit */}
//           <button
//             type="submit"
//             className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-lg transition duration-300"
//           >
//             Confirm Appointment
//           </button>

//         </form>
//       </div>
//     </div>
//   );
// }

// export default Appointment;