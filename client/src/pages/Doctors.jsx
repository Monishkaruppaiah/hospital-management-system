

// import { useState } from "react";

// const Doctors = () => {
//   const [search, setSearch] = useState("");
//   const [selectedSpecialty, setSelectedSpecialty] = useState("All Specialties");

//   const specializations = [
//     "All Specialties",
//     "Anesthesiology",
//     "Cardiology",
//     "Cardiothoracic Surgery",
//     "Critical Care Medicine",
//     "Dermatology",
//     "Endocrinology",
//     "ENT (Otolaryngology)",
//     "Gastroenterology",
//     "General Medicine",
//     "General Surgery",
//     "Hematology",
//     "Nephrology",
//     "Neurology",
//     "Neurosurgery",
//     "Obstetrics & Gynecology",
//     "Oncology",
//     "Ophthalmology",
//     "Orthopedics",
//     "Pediatrics",
//     "Plastic Surgery",
//     "Psychiatry",
//     "Pulmonology",
//     "Radiology",
//     "Rheumatology",
//     "Urology",
//     "Vascular Surgery",
//     "Emergency Medicine",
//     "Bariatric Surgery",
//     "Physical Medicine & Rehabilitation"
//   ];

//   const doctorsData = [
//     { id: 1, name: "Dr. Ganesh C", specialization: "Anesthesiology", designation: "Professor / Sr. Consultant", image: "https://randomuser.me/api/portraits/men/1.jpg" },
//     { id: 2, name: "Dr. Sivakumar P", specialization: "Cardiology", designation: "Associate Professor", image: "https://randomuser.me/api/portraits/men/2.jpg" },
//     { id: 3, name: "Dr. Dhanabagyam G", specialization: "Pediatrics", designation: "Professor", image: "https://randomuser.me/api/portraits/women/3.jpg" },
//     { id: 4, name: "Dr. Prasanth Kumar MS", specialization: "Emergency Medicine", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/4.jpg" },
//     { id: 5, name: "Dr. Ramesh B", specialization: "General Surgery", designation: "Consultant", image: "https://randomuser.me/api/portraits/men/5.jpg" },
//     { id: 6, name: "Dr. Meenakshi S", specialization: "Dermatology", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/women/6.jpg" },
//     { id: 7, name: "Dr. Aravind R", specialization: "Orthopedics", designation: "Professor", image: "https://randomuser.me/api/portraits/men/7.jpg" },
//     { id: 8, name: "Dr. Lakshmi Priya", specialization: "Obstetrics & Gynecology", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/8.jpg" },
//     { id: 9, name: "Dr. Harishankar V", specialization: "Neurology", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/9.jpg" },
//     { id: 10, name: "Dr. Kavitha M", specialization: "Radiology", designation: "Associate Professor", image: "https://randomuser.me/api/portraits/women/10.jpg" },
//     { id: 11, name: "Dr. Senthil Kumar", specialization: "Gastroenterology", designation: "Professor", image: "https://randomuser.me/api/portraits/men/11.jpg" },
//     { id: 12, name: "Dr. Anitha R", specialization: "Endocrinology", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/12.jpg" },
//     { id: 13, name: "Dr. Rajesh K", specialization: "Urology", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/13.jpg" },
//     { id: 14, name: "Dr. Nandhini V", specialization: "Ophthalmology", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/14.jpg" },
//     { id: 15, name: "Dr. Vignesh S", specialization: "Pulmonology", designation: "Associate Professor", image: "https://randomuser.me/api/portraits/men/15.jpg" },
//     { id: 16, name: "Dr. Deepa R", specialization: "Psychiatry", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/women/16.jpg" },
//     { id: 17, name: "Dr. Manoj Kumar", specialization: "Nephrology", designation: "Professor", image: "https://randomuser.me/api/portraits/men/17.jpg" },
//     { id: 18, name: "Dr. Swathi K", specialization: "Oncology", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/18.jpg" },
//     { id: 19, name: "Dr. Bala Subramanian", specialization: "Cardiothoracic Surgery", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/19.jpg" },
//     { id: 20, name: "Dr. Aishwarya N", specialization: "Plastic Surgery", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/20.jpg" },
//     { id: 21, name: "Dr. Pradeep Kumar", specialization: "Hematology", designation: "Professor", image: "https://randomuser.me/api/portraits/men/21.jpg" },
//     { id: 22, name: "Dr. Ramya S", specialization: "Critical Care Medicine", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/women/22.jpg" },
//     { id: 23, name: "Dr. Tharun Raj", specialization: "ENT (Otolaryngology)", designation: "Consultant", image: "https://randomuser.me/api/portraits/men/23.jpg" },
//     { id: 24, name: "Dr. Priyadharshini", specialization: "Rheumatology", designation: "Associate Professor", image: "https://randomuser.me/api/portraits/women/24.jpg" },
//     { id: 25, name: "Dr. Gokul Raj", specialization: "Vascular Surgery", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/25.jpg" },
//     { id: 26, name: "Dr. Hemalatha P", specialization: "General Medicine", designation: "Professor", image: "https://randomuser.me/api/portraits/women/26.jpg" },
//     { id: 27, name: "Dr. Karthikeyan M", specialization: "Neurosurgery", designation: "Consultant", image: "https://randomuser.me/api/portraits/men/27.jpg" },
//     { id: 28, name: "Dr. Shalini R", specialization: "Bariatric Surgery", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/women/28.jpg" },
//     { id: 29, name: "Dr. Dinesh Kumar", specialization: "Emergency Medicine", designation: "Consultant", image: "https://randomuser.me/api/portraits/men/29.jpg" },
//     { id: 30, name: "Dr. Mythili V", specialization: "Physical Medicine & Rehabilitation", designation: "Associate Professor", image: "https://randomuser.me/api/portraits/women/30.jpg" },
//     { id: 31, name: "Dr. Ajith R", specialization: "Cardiology", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/31.jpg" },
//     { id: 32, name: "Dr. Revathi K", specialization: "Dermatology", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/32.jpg" },
//     { id: 33, name: "Dr. Suresh Babu", specialization: "Orthopedics", designation: "Professor", image: "https://randomuser.me/api/portraits/men/33.jpg" },
//     { id: 34, name: "Dr. Keerthana M", specialization: "Pediatrics", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/34.jpg" },
//     { id: 35, name: "Dr. Lokesh Kumar", specialization: "General Surgery", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/35.jpg" },
//     { id: 36, name: "Dr. Bhavani S", specialization: "Obstetrics & Gynecology", designation: "Professor", image: "https://randomuser.me/api/portraits/women/36.jpg" },
//     { id: 37, name: "Dr. Vinoth Raj", specialization: "Pulmonology", designation: "Consultant", image: "https://randomuser.me/api/portraits/men/37.jpg" },
//     { id: 38, name: "Dr. Sneha P", specialization: "Radiology", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/women/38.jpg" },
//     { id: 39, name: "Dr. Mohan Krishna", specialization: "Nephrology", designation: "Associate Professor", image: "https://randomuser.me/api/portraits/men/39.jpg" },
//     { id: 40, name: "Dr. Divya Lakshmi", specialization: "Oncology", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/40.jpg" }
//   ];

//   const filteredDoctors = doctorsData.filter((doctor) => {
//     const matchesSpecialty =
//       selectedSpecialty === "All Specialties" ||
//       doctor.specialization === selectedSpecialty;

//     const matchesSearch =
//       doctor.name.toLowerCase().includes(search.toLowerCase()) ||
//       doctor.specialization.toLowerCase().includes(search.toLowerCase());

//     return matchesSpecialty && matchesSearch;
//   });

//   return (
//     <div className="min-h-screen bg-gray-50 p-10">
//       <h1 className="text-4xl font-bold mb-8 text-center">
//         Find Our Doctors
//       </h1>

//       <div className="flex flex-col md:flex-row gap-4 justify-center mb-10">
//         <select
//           value={selectedSpecialty}
//           onChange={(e) => setSelectedSpecialty(e.target.value)}
//           className="p-3 border rounded-lg w-64"
//         >
//           {specializations.map((spec, index) => (
//             <option key={index} value={spec}>{spec}</option>
//           ))}
//         </select>

//         <input
//           type="text"
//           placeholder="Search doctors..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="p-3 border rounded-lg w-64"
//         />
//       </div>

//       <div className="grid md:grid-cols-4 gap-6">
//         {filteredDoctors.map((doctor) => (
//           <div key={doctor.id} className="bg-white rounded-xl shadow-md overflow-hidden">
//             <img
//               src={doctor.image}
//               alt={doctor.name}
//               className="w-full h-56 object-cover"
//             />
//             <div className="p-4 text-center">
//               <h3 className="font-bold text-lg">{doctor.name}</h3>
//               <p className="text-gray-500">{doctor.designation}</p>
//               <p className="text-red-500 mt-2">{doctor.specialization}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
    
//   );
// };

// export default Doctors;



// import { useState } from "react";

// const Doctors = () => {
//   const [search, setSearch] = useState("");
//   const [selectedSpecialty, setSelectedSpecialty] = useState("All Specialties");

//   const specializations = [
//     "All Specialties",
//     "Anesthesiology",
//     "Cardiology",
//     "Dermatology",
//     "General Medicine",
//     "General Surgery",
//     "Neurology",
//     "Orthopedics",
//     "Pediatrics",
//     "Radiology",
//     "Oncology",
//     "Urology",
//     "Pulmonology",
//     "Psychiatry"
//   ];

//   const doctorsData = Array.from({ length: 100 }, (_, index) => ({
//     id: index + 1,
//     name:
//       index % 2 === 0
//         ? `Dr. Rajesh Kumar ${index + 1}`
//         : `Dr. Priya Sharma ${index + 1}`,
//     specialization:
//       specializations[(index % (specializations.length - 1)) + 1],
//     designation:
//       index % 3 === 0
//         ? "Professor / Senior Consultant"
//         : index % 3 === 1
//         ? "Associate Consultant"
//         : "Consultant",

//     // ✅ REAL HUMAN PHOTOS
//     image: `https://randomuser.me/api/portraits/${
//       index % 2 === 0 ? "men" : "women"
//     }/${(index % 90) + 1}.jpg`
//   }));

//   const filteredDoctors = doctorsData.filter((doctor) => {
//     const matchesSpecialty =
//       selectedSpecialty === "All Specialties" ||
//       doctor.specialization === selectedSpecialty;

//     const matchesSearch =
//       doctor.name.toLowerCase().includes(search.toLowerCase()) ||
//       doctor.specialization.toLowerCase().includes(search.toLowerCase());

//     return matchesSpecialty && matchesSearch;
//   });

//   return (
//     <div className="min-h-screen bg-gray-50 p-10">
//       <h1 className="text-4xl font-bold mb-8 text-center">
//         Find Our Doctors
//       </h1>

//       <div className="flex flex-col md:flex-row gap-4 justify-center mb-10">
//         <select
//           value={selectedSpecialty}
//           onChange={(e) => setSelectedSpecialty(e.target.value)}
//           className="p-3 border rounded-lg w-64"
//         >
//           {specializations.map((spec, index) => (
//             <option key={index} value={spec}>
//               {spec}
//             </option>
//           ))}
//         </select>

//         <input
//           type="text"
//           placeholder="Search doctors..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="p-3 border rounded-lg w-64"
//         />
//       </div>

//       <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
//         {filteredDoctors.map((doctor) => (
//           <div
//             key={doctor.id}
//             className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
//           >
//             <img
//               src={doctor.image}
//               alt={doctor.name}
//               className="w-full h-60 object-cover"
//             />

//             <div className="p-5 text-center">
//               <h3 className="font-bold text-lg">{doctor.name}</h3>
//               <p className="text-gray-500 text-sm">{doctor.designation}</p>
//               <p className="text-blue-600 font-medium mt-2">
//                 {doctor.specialization}
//               </p>

//               <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition">
//                 Book Appointment
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Doctors;




import { useState } from "react";
import { Stethoscope, Video, Phone, Calendar, Search, MapPin, Award } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";

export const specializations = [
    "All Specialties",
    "Anesthesiology",
    "Cardiology",
    "Cardiothoracic Surgery",
    "Critical Care Medicine",
    "Dermatology",
    "Endocrinology",
    "ENT (Otolaryngology)",
    "Gastroenterology",
    "General Medicine",
    "General Surgery",
    "Hematology",
    "Nephrology",
    "Neurology",
    "Neurosurgery",
    "Obstetrics & Gynecology",
    "Oncology",
    "Ophthalmology",
    "Orthopedics",
    "Pediatrics",
    "Plastic Surgery",
    "Psychiatry",
    "Pulmonology",
    "Radiology",
    "Rheumatology",
    "Urology",
    "Vascular Surgery",
    "Emergency Medicine",
    "Bariatric Surgery",
  "Physical Medicine & Rehabilitation"
];

export const doctorsData = [
  { id: 1, name: "Dr. Ganesh C", specialization: "Anesthesiology", designation: "Professor / Sr. Consultant", image: "https://randomuser.me/api/portraits/men/1.jpg" },
    { id: 2, name: "Dr. Sivakumar P", specialization: "Cardiology", designation: "Associate Professor", image: "https://randomuser.me/api/portraits/men/2.jpg" },
    { id: 3, name: "Dr. Dhanabagyam G", specialization: "Pediatrics", designation: "Professor", image: "https://randomuser.me/api/portraits/women/3.jpg" },
    { id: 4, name: "Dr. Prasanth Kumar MS", specialization: "Emergency Medicine", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/4.jpg" },
    { id: 5, name: "Dr. Ramesh B", specialization: "General Surgery", designation: "Consultant", image: "https://randomuser.me/api/portraits/men/5.jpg" },
    { id: 6, name: "Dr. Meenakshi S", specialization: "Dermatology", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/women/6.jpg" },
    { id: 7, name: "Dr. Aravind R", specialization: "Orthopedics", designation: "Professor", image: "https://randomuser.me/api/portraits/men/7.jpg" },
    { id: 8, name: "Dr. Lakshmi Priya", specialization: "Obstetrics & Gynecology", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/8.jpg" },
    { id: 9, name: "Dr. Harishankar V", specialization: "Neurology", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/9.jpg" },
    { id: 10, name: "Dr. Kavitha M", specialization: "Radiology", designation: "Associate Professor", image: "https://randomuser.me/api/portraits/women/10.jpg" },
    { id: 11, name: "Dr. Senthil Kumar", specialization: "Gastroenterology", designation: "Professor", image: "https://randomuser.me/api/portraits/men/11.jpg" },
    { id: 12, name: "Dr. Anitha R", specialization: "Endocrinology", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/12.jpg" },
    { id: 13, name: "Dr. Rajesh K", specialization: "Urology", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/13.jpg" },
    { id: 14, name: "Dr. Nandhini V", specialization: "Ophthalmology", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/14.jpg" },
    { id: 15, name: "Dr. Vignesh S", specialization: "Pulmonology", designation: "Associate Professor", image: "https://randomuser.me/api/portraits/men/15.jpg" },
    { id: 16, name: "Dr. Deepa R", specialization: "Psychiatry", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/women/16.jpg" },
    { id: 17, name: "Dr. Manoj Kumar", specialization: "Nephrology", designation: "Professor", image: "https://randomuser.me/api/portraits/men/17.jpg" },
    { id: 18, name: "Dr. Swathi K", specialization: "Oncology", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/18.jpg" },
    { id: 19, name: "Dr. Bala Subramanian", specialization: "Cardiothoracic Surgery", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/19.jpg" },
    { id: 20, name: "Dr. Aishwarya N", specialization: "Plastic Surgery", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/20.jpg" },
    { id: 21, name: "Dr. Pradeep Kumar", specialization: "Hematology", designation: "Professor", image: "https://randomuser.me/api/portraits/men/21.jpg" },
    { id: 22, name: "Dr. Ramya S", specialization: "Critical Care Medicine", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/women/22.jpg" },
    { id: 23, name: "Dr. Tharun Raj", specialization: "ENT (Otolaryngology)", designation: "Consultant", image: "https://randomuser.me/api/portraits/men/23.jpg" },
    { id: 24, name: "Dr. Priyadharshini", specialization: "Rheumatology", designation: "Associate Professor", image: "https://randomuser.me/api/portraits/women/24.jpg" },
    { id: 25, name: "Dr. Gokul Raj", specialization: "Vascular Surgery", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/25.jpg" },
    { id: 26, name: "Dr. Hemalatha P", specialization: "General Medicine", designation: "Professor", image: "https://randomuser.me/api/portraits/women/26.jpg" },
    { id: 27, name: "Dr. Karthikeyan M", specialization: "Neurosurgery", designation: "Consultant", image: "https://randomuser.me/api/portraits/men/27.jpg" },
    { id: 28, name: "Dr. Shalini R", specialization: "Bariatric Surgery", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/women/28.jpg" },
    { id: 29, name: "Dr. Dinesh Kumar", specialization: "Emergency Medicine", designation: "Consultant", image: "https://randomuser.me/api/portraits/men/29.jpg" },
    { id: 30, name: "Dr. Mythili V", specialization: "Physical Medicine & Rehabilitation", designation: "Associate Professor", image: "https://randomuser.me/api/portraits/women/30.jpg" },
    { id: 31, name: "Dr. Ajith R", specialization: "Cardiology", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/31.jpg" },
    { id: 32, name: "Dr. Revathi K", specialization: "Dermatology", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/32.jpg" },
    { id: 33, name: "Dr. Suresh Babu", specialization: "Orthopedics", designation: "Professor", image: "https://randomuser.me/api/portraits/men/33.jpg" },
    { id: 34, name: "Dr. Keerthana M", specialization: "Pediatrics", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/34.jpg" },
    { id: 35, name: "Dr. Lokesh Kumar", specialization: "General Surgery", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/35.jpg" },
    { id: 36, name: "Dr. Bhavani S", specialization: "Obstetrics & Gynecology", designation: "Professor", image: "https://randomuser.me/api/portraits/women/36.jpg" },
    { id: 37, name: "Dr. Vinoth Raj", specialization: "Pulmonology", designation: "Consultant", image: "https://randomuser.me/api/portraits/men/37.jpg" },
    { id: 38, name: "Dr. Sneha P", specialization: "Radiology", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/women/38.jpg" },
    { id: 39, name: "Dr. Mohan Krishna", specialization: "Nephrology", designation: "Associate Professor", image: "https://randomuser.me/api/portraits/men/39.jpg" },
  ];

const Doctors = () => {
  const [search, setSearch] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All Specialties");
  const navigate = useNavigate();

  const handleBookAppointment = (doctor) => {
    navigate('/appointment', {
      state: {
        selectedDoctor: doctor.name,
        selectedDepartment: doctor.specialization
      }
    });
  };

  const filteredDoctors = doctorsData.filter((doctor) => {
    const matchesSpecialty =
      selectedSpecialty === "All Specialties" ||
      doctor.specialization === selectedSpecialty;

    const matchesSearch =
      doctor.name.toLowerCase().includes(search.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(search.toLowerCase());

    return matchesSpecialty && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      {/* HEADER OVERLAPPING HERO */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-teal-800 pb-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-teal-300 opacity-10 rounded-full blur-3xl"></div>
        </div>

        {/* Top Emergency Bar - Spread Phone Numbers */}
        <div className="border-b border-white/10 text-white/90 text-sm py-3 px-6 flex flex-col md:flex-row justify-between items-center relative z-10 backdrop-blur-sm bg-black/10">
          <div className="flex items-center gap-2 mb-2 md:mb-0">
             <span className="animate-pulse w-2 h-2 bg-red-500 rounded-full block"></span>
             <span className="font-medium tracking-wide">24/7 EMERGENCY & AMBULANCE SERVICES</span>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-8 font-semibold tracking-wider">
            <div className="flex items-center gap-2"><Phone size={16} className="text-teal-400"/> +91-422-4323999</div>
            <div className="flex items-center gap-2"><Phone size={16} className="text-teal-400"/> 95665 95665</div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="relative z-20 flex justify-between items-center px-12 py-6 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white text-blue-900 rounded-xl flex items-center justify-center font-black text-xl shadow-lg">NH</div>
            <div>
              <h1 className="text-2xl text-white font-bold leading-none">Namakkal Hospital</h1>
              <p className="text-teal-200 text-xs font-semibold tracking-widest mt-1">PREMIUM CARE</p>
            </div>
          </div>

          <div className="text-white hidden md:flex space-x-8 font-medium items-center">
            <Link to="/" className="hover:text-teal-300 transition-colors">Home</Link>
            <Link to="/about" className="hover:text-teal-300 transition-colors">About Us</Link>
            <Link to="/doctors" className="text-teal-300 border-b-2 border-teal-300 pb-1">Consultants</Link>
            <Link to="/login" className="bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-2 rounded-full transition-all">Login</Link>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 text-center mt-8 px-6 max-w-4xl mx-auto">
          <Stethoscope className="mx-auto text-teal-400/30 w-24 h-24 mb-4" />
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">Our Expert Specialists</h2>
          <p className="text-blue-100 text-lg md:text-xl leading-relaxed">
            Find the right care for you. Book an in-person visit or schedule a secure <span className="font-bold text-teal-300 border-b border-teal-300/50 pb-1">video consultation</span> with our world-class medical professionals.
          </p>
        </div>
      </div>

      {/* SEARCH AND FILTER BAR */}
      <div className="max-w-6xl mx-auto -mt-10 relative z-20 px-6">
        <div className="bg-white rounded-2xl shadow-xl shadow-blue-900/5 p-4 md:p-6 flex flex-col md:flex-row gap-4 justify-between items-center border border-gray-100">
          <div className="flex-1 w-full relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by doctor name or specialty..."
              className="w-full bg-gray-50 border border-gray-200 pl-12 pr-4 py-4 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none transition text-gray-700 font-medium"
              onChange={(e) => setSearch(e.target.value)}
              value={search}
            />
          </div>
          
          <div className="w-full md:w-80">
            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 px-4 py-4 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none transition text-gray-700 font-medium cursor-pointer"
            >
              {specializations.map((spec, index) => (
                <option key={index} value={spec}>{spec}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* DOCTORS GRID */}
      <div className="max-w-7xl mx-auto px-6 mt-16">
        {filteredDoctors.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="text-gray-400 w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No experts found</h3>
            <p className="text-gray-500 text-lg">We couldn't find any professional matching your specific criteria.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredDoctors.map((doctor) => (
              <div key={doctor.id} className="bg-white rounded-3xl shadow-lg shadow-gray-200/50 border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group flex flex-col">
                
                {/* Image & Badges */}
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-0 bg-blue-600/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-r-lg flex items-center shadow-md border-r border-y border-white/10">
                     <Award size={14} className="mr-1.5" /> Premium
                  </div>
                  <div className="absolute bottom-4 right-4 bg-teal-500/95 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center shadow-lg border border-white/20">
                    <Video size={14} className="mr-1.5" /> Video Call Available
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-extrabold text-xl text-gray-800 mb-1 leading-tight group-hover:text-blue-700 transition-colors">{doctor.name}</h3>
                    <p className="text-teal-600 font-bold text-sm mb-4 tracking-wide">{doctor.specialization}</p>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex items-start text-gray-600 text-sm font-medium">
                        <Stethoscope size={18} className="mr-3 mt-0.5 text-blue-400 shrink-0" />
                        <span>{doctor.designation}</span>
                      </div>
                      <div className="flex items-center text-gray-600 text-sm font-medium">
                        <Phone size={18} className="mr-3 text-blue-400 shrink-0" />
                        <span>Direct: 0422-432-10{doctor.id < 10 ? `0${doctor.id}` : doctor.id}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleBookAppointment(doctor)}
                    className="w-full bg-gray-50 border border-gray-200 text-blue-700 hover:bg-gradient-to-r hover:from-blue-700 hover:to-teal-600 hover:text-white hover:border-transparent font-bold py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-sm group-hover:shadow-md"
                  >
                    <Calendar size={18} />
                    <span>Book Appointment</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default Doctors;



// import { useState } from "react";
// import { Stethoscope } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// export const specializations = [
//     "All Specialties",
//     "Anesthesiology",
//     "Cardiology",
//     "Cardiothoracic Surgery",
//     "Critical Care Medicine",
//     "Dermatology",
//     "Endocrinology",
//     "ENT (Otolaryngology)",
//     "Gastroenterology",
//     "General Medicine",
//     "General Surgery",
//     "Hematology",
//     "Nephrology",
//     "Neurology",
//     "Neurosurgery",
//     "Obstetrics & Gynecology",
//     "Oncology",
//     "Ophthalmology",
//     "Orthopedics",
//     "Pediatrics",
//     "Plastic Surgery",
//     "Psychiatry",
//     "Pulmonology",
//     "Radiology",
//     "Rheumatology",
//     "Urology",
//     "Vascular Surgery",
//     "Emergency Medicine",
//     "Bariatric Surgery",
//   "Physical Medicine & Rehabilitation"
// ];

// export const doctorsData = [
//   { id: 1, name: "Dr. Ganesh C", specialization: "Anesthesiology", designation: "Professor / Sr. Consultant", image: "https://randomuser.me/api/portraits/men/1.jpg" },
//     { id: 2, name: "Dr. Sivakumar P", specialization: "Cardiology", designation: "Associate Professor", image: "https://randomuser.me/api/portraits/men/2.jpg" },
//     { id: 3, name: "Dr. Dhanabagyam G", specialization: "Pediatrics", designation: "Professor", image: "https://randomuser.me/api/portraits/women/3.jpg" },
//     { id: 4, name: "Dr. Prasanth Kumar MS", specialization: "Emergency Medicine", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/4.jpg" },
//     { id: 5, name: "Dr. Ramesh B", specialization: "General Surgery", designation: "Consultant", image: "https://randomuser.me/api/portraits/men/5.jpg" },
//     { id: 6, name: "Dr. Meenakshi S", specialization: "Dermatology", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/women/6.jpg" },
//     { id: 7, name: "Dr. Aravind R", specialization: "Orthopedics", designation: "Professor", image: "https://randomuser.me/api/portraits/men/7.jpg" },
//     { id: 8, name: "Dr. Lakshmi Priya", specialization: "Obstetrics & Gynecology", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/8.jpg" },
//     { id: 9, name: "Dr. Harishankar V", specialization: "Neurology", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/9.jpg" },
//     { id: 10, name: "Dr. Kavitha M", specialization: "Radiology", designation: "Associate Professor", image: "https://randomuser.me/api/portraits/women/10.jpg" },
//     { id: 11, name: "Dr. Senthil Kumar", specialization: "Gastroenterology", designation: "Professor", image: "https://randomuser.me/api/portraits/men/11.jpg" },
//     { id: 12, name: "Dr. Anitha R", specialization: "Endocrinology", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/12.jpg" },
//     { id: 13, name: "Dr. Rajesh K", specialization: "Urology", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/13.jpg" },
//     { id: 14, name: "Dr. Nandhini V", specialization: "Ophthalmology", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/14.jpg" },
//     { id: 15, name: "Dr. Vignesh S", specialization: "Pulmonology", designation: "Associate Professor", image: "https://randomuser.me/api/portraits/men/15.jpg" },
//     { id: 16, name: "Dr. Deepa R", specialization: "Psychiatry", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/women/16.jpg" },
//     { id: 17, name: "Dr. Manoj Kumar", specialization: "Nephrology", designation: "Professor", image: "https://randomuser.me/api/portraits/men/17.jpg" },
//     { id: 18, name: "Dr. Swathi K", specialization: "Oncology", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/18.jpg" },
//     { id: 19, name: "Dr. Bala Subramanian", specialization: "Cardiothoracic Surgery", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/19.jpg" },
//     { id: 20, name: "Dr. Aishwarya N", specialization: "Plastic Surgery", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/20.jpg" },
//     { id: 21, name: "Dr. Pradeep Kumar", specialization: "Hematology", designation: "Professor", image: "https://randomuser.me/api/portraits/men/21.jpg" },
//     { id: 22, name: "Dr. Ramya S", specialization: "Critical Care Medicine", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/women/22.jpg" },
//     { id: 23, name: "Dr. Tharun Raj", specialization: "ENT (Otolaryngology)", designation: "Consultant", image: "https://randomuser.me/api/portraits/men/23.jpg" },
//     { id: 24, name: "Dr. Priyadharshini", specialization: "Rheumatology", designation: "Associate Professor", image: "https://randomuser.me/api/portraits/women/24.jpg" },
//     { id: 25, name: "Dr. Gokul Raj", specialization: "Vascular Surgery", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/25.jpg" },
//     { id: 26, name: "Dr. Hemalatha P", specialization: "General Medicine", designation: "Professor", image: "https://randomuser.me/api/portraits/women/26.jpg" },
//     { id: 27, name: "Dr. Karthikeyan M", specialization: "Neurosurgery", designation: "Consultant", image: "https://randomuser.me/api/portraits/men/27.jpg" },
//     { id: 28, name: "Dr. Shalini R", specialization: "Bariatric Surgery", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/women/28.jpg" },
//     { id: 29, name: "Dr. Dinesh Kumar", specialization: "Emergency Medicine", designation: "Consultant", image: "https://randomuser.me/api/portraits/men/29.jpg" },
//     { id: 30, name: "Dr. Mythili V", specialization: "Physical Medicine & Rehabilitation", designation: "Associate Professor", image: "https://randomuser.me/api/portraits/women/30.jpg" },
//     { id: 31, name: "Dr. Ajith R", specialization: "Cardiology", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/31.jpg" },
//     { id: 32, name: "Dr. Revathi K", specialization: "Dermatology", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/32.jpg" },
//     { id: 33, name: "Dr. Suresh Babu", specialization: "Orthopedics", designation: "Professor", image: "https://randomuser.me/api/portraits/men/33.jpg" },
//     { id: 34, name: "Dr. Keerthana M", specialization: "Pediatrics", designation: "Consultant", image: "https://randomuser.me/api/portraits/women/34.jpg" },
//     { id: 35, name: "Dr. Lokesh Kumar", specialization: "General Surgery", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/men/35.jpg" },
//     { id: 36, name: "Dr. Bhavani S", specialization: "Obstetrics & Gynecology", designation: "Professor", image: "https://randomuser.me/api/portraits/women/36.jpg" },
//     { id: 37, name: "Dr. Vinoth Raj", specialization: "Pulmonology", designation: "Consultant", image: "https://randomuser.me/api/portraits/men/37.jpg" },
//     { id: 38, name: "Dr. Sneha P", specialization: "Radiology", designation: "Senior Consultant", image: "https://randomuser.me/api/portraits/women/38.jpg" },
//     { id: 39, name: "Dr. Mohan Krishna", specialization: "Nephrology", designation: "Associate Professor", image: "https://randomuser.me/api/portraits/men/39.jpg" },
//   ];

// const Doctors = () => {
//   const [search, setSearch] = useState("");
//   const [selectedSpecialty, setSelectedSpecialty] = useState("All Specialties");
//   const navigate = useNavigate();

//   const handleBookAppointment = (doctor) => {
//     navigate('/appointment', {
//       state: {
//         selectedDoctor: doctor.name,
//         selectedDepartment: doctor.specialization
//       }
//     });
//   };

//   const filteredDoctors = doctorsData.filter((doctor) => {
//     const matchesSpecialty =
//       selectedSpecialty === "All Specialties" ||
//       doctor.specialization === selectedSpecialty;

//     const matchesSearch =
//       doctor.name.toLowerCase().includes(search.toLowerCase()) ||
//       doctor.specialization.toLowerCase().includes(search.toLowerCase());

//     return matchesSpecialty && matchesSearch;
//   });

//   return (
//     <div className="min-h-screen bg-gray-50">

//       {/* ================= HEADER SECTION ================= */}

//       {/* Top Emergency Bar */}
//       <div className="bg-blue-900  to-teal-700 text-white text-sm py-2 px-6 flex justify-between items-center">
// {/*         
//       <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 text-white overflow-hidden"> */}
//         <div>
//           24 HOURS ACCIDENT, EMERGENCY & AMBULANCE SERVICES
//         </div>
//         <div className="hidden md:block">
//           +91-422-4323999 | 95665 95665 | 82201 88844
//         </div>
//       </div>

//       {/* Logo + Search */}
//       <div className="bg-white py-6 px-10 flex flex-col md:flex-row justify-between items-center shadow-sm">
//         <div className="flex items-center gap-4">
//           <div className="bg-blue-800 text-white font-bold px-4 py-3 rounded">
//               NKLH
//           </div>
//           <div>
//             <h1 className="text-2xl font-semibold text-blue-900">
//              Namakkal Hospital
//             </h1>
//             <p className="text-gray-500 text-sm">
//               MAKING THE IMPOSSIBLE, POSSIBLE
//             </p>
//           </div>
//         </div>

//         <div className="mt-4 md:mt-0 flex gap-2">
          
//         </div>
//       </div>

//       {/* Navigation */}
//       <div className="bg-gray-100 border-t border-b">
//         <div className="max-w-7xl mx-auto px-6 py-4 flex gap-8 font-medium text-gray-700">
//           <span>HOME</span>
//           <span>ABOUT US</span>
          
//           <span className="text-blue-800 font-semibold">CONSULTANTS</span>
//           <span>DEPARTMENTS</span>
       
//         </div>
//       </div>
// {/* 
//       <div className="bg-gray-100 border-t border-b">
//   <div className="max-w-7xl mx-auto px-6 py-4 flex gap-8 font-medium text-gray-700">

//     <Link to="/home" className="hover:text-blue-700">
//       HOME
//     </Link>

//     <Link to="/about" className="hover:text-blue-700">
//       ABOUT US
//     </Link>

//     <Link to="/doctors" className="text-blue-800 font-semibold">
//       CONSULTANTS
//     </Link>

//     <Link to="/departments" className="hover:text-blue-700">
//       DEPARTMENTS
//     </Link>

//   </div>
// </div> */}

//       {/* Breadcrumb Banner */}
//       <div className="relative bg-gradient-to-r from-blue-100 to-blue-50 py-14 px-10 overflow-hidden">
//         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center relative z-10">

//           <div className="text-gray-600 text-sm mb-4 md:mb-0">
//             Home <span className="mx-2">{">"}</span>
//             Doctors Contact Numbers
//           </div>

//           <h2 className="text-3xl md:text-4xl font-bold text-blue-900">
//             DOCTORS CONTACT NUMBERS
//           </h2>
//         </div>

//         <Stethoscope className="absolute right-16 top-1/2 -translate-y-1/2 text-blue-300 w-40 h-40 opacity-30" />
//       </div>

//       {/* ================= DOCTORS LIST SECTION ================= */}

//       <div className="p-10">

//         <h1 className="text-4xl font-bold mb-8 text-center">
//           Find Our Doctors
//         </h1>

//         <div className="flex flex-col md:flex-row gap-4 justify-center mb-10">
//           <select
//             value={selectedSpecialty}
//             onChange={(e) => setSelectedSpecialty(e.target.value)}
//             className="p-3 border rounded-lg w-64"
//           >
//             {specializations.map((spec, index) => (
//               <option key={index} value={spec}>{spec}</option>
//             ))}
//           </select>

//              <input
//             type="text"
//             placeholder="Search..."
//             className="border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
//              onChange={(e) => setSearch(e.target.value)}
//           />
          
//           <button className="bg-blue-800 text-white px-4 py-2 rounded-lg">
//             GO
//           </button>
//         </div>

//         <div className="grid md:grid-cols-4 gap-6">
//           {filteredDoctors.map((doctor) => (
//             <div key={doctor.id} className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col">
//               <img
//                 src={doctor.image}
//                 alt={doctor.name}
//                 className="w-full h-56 object-cover shrink-0"
//               />
//               <div className="p-4 text-center flex-1 flex flex-col justify-between">
//                 <div>
//                   <h3 className="font-bold text-lg">{doctor.name}</h3>
//                   <p className="text-gray-500">{doctor.designation}</p>
//                   <p className="text-teal-600 font-medium mt-2">{doctor.specialization}</p>
//                 </div>
//                 <button
//                   onClick={() => handleBookAppointment(doctor)}
//                   className="mt-4 w-full bg-gradient-to-r from-blue-700 to-teal-600 hover:from-blue-800 hover:to-teal-700 text-white py-2 rounded-lg transition-all duration-300 font-medium"
//                 >
//                   Book Appointment
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>

//       </div>

//     </div>
//   );
// };

// export default Doctors;
 