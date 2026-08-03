




// import { useState } from "react";
// import { Search, Phone, Camera } from "lucide-react";

// const medicines = [
//   "Dolo 650mg Strip Of 15 Tablets",
//   "Ecosprin 75mg Strip Of 14 Tablets",
//   "Evion 400mg Strip Of 10 Capsules",
//   "Pan 40mg Strip Of 15 Tablets",
//   "Paracetamol 500mg Tablets",
//   "Azithromycin 500mg",
//   "Cetirizine 10mg",
//   "Amoxicillin 500mg",
//   "Metformin 500mg",
//   "Atorvastatin 10mg",
//   "Calcium + Vitamin D3",
//   "Vitamin B Complex",
//   "ORS Sachet",
//   "Ibuprofen 400mg",
//   "Montelukast 10mg",
//   "Pantoprazole 40mg",
//   "Cough Syrup DX",
//   "Multivitamin Capsules",
//   "Insulin Injection",
//   "Thyronorm 50mcg",
//   "Crocin Advance",
//   "Zincovit Tablets",
//   "Digene Gel",
//   "Shelcal 500",
//   "Limcee Vitamin C",
//   "Becosules Capsules",
//   "Revital H",
//   "Volini Spray",
//   "Moov Cream",
//   "Benadryl Syrup"
// ];

// const Pharmacy = () => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [showDropdown, setShowDropdown] = useState(false);

//   const filtered = medicines.filter((item) =>
//     item.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="min-h-screen bg-gray-50">

//       {/* ===== WHITE TOP MENU BAR ===== */}
//       <div className="bg-white shadow-sm border-b">
//         <div className="max-w-7xl mx-auto px-6 py-4 flex justify-center gap-10 text-gray-700 font-medium">
//           <div className="hover:text-green-600 cursor-pointer">
//             Medicine
//           </div>
//           <div className="hover:text-green-600 cursor-pointer">
//             Healthcare ▼
//           </div>
//           <div className="hover:text-green-600 cursor-pointer">
//             Lab Tests ▼
//           </div>
//           <div className="hover:text-green-600 cursor-pointer">
//             PLUS
//           </div>
//           <div className="hover:text-green-600 cursor-pointer">
//             Health Blogs
//           </div>
//         </div>
//       </div>

//       {/* ===== HERO SECTION ===== */}
//       <div className="bg-gradient-to-r from-green-900 to-teal-700 text-white py-16 px-6">
//         <div className="max-w-6xl mx-auto text-center">

//           <h1 className="text-4xl md:text-5xl font-bold">
//             Get Medicines Fast{" "}
//             <span className="text-yellow-400">
//               with Superfast Delivery
//             </span>{" "}
//             in your city
//           </h1>

//           <p className="mt-4 text-lg opacity-90">
//             ONLY ON HOSPITALAI PHARMACY
//           </p>

//           {/* Feature Cards */}
//           <div className="grid md:grid-cols-3 gap-6 mt-12">
//             <div className="bg-white/10 p-6 rounded-xl backdrop-blur-md">
//               <h3 className="font-semibold text-lg">Cash on Delivery</h3>
//               <p className="text-sm opacity-80">On all your orders</p>
//             </div>

//             <div className="bg-white/10 p-6 rounded-xl backdrop-blur-md">
//               <h3 className="font-semibold text-lg">Express Delivery</h3>
//               <p className="text-sm opacity-80">Free & fast in your city</p>
//             </div>

//             <div className="bg-white/10 p-6 rounded-xl backdrop-blur-md">
//               <h3 className="font-semibold text-lg">Easy Returns</h3>
//               <p className="text-sm opacity-80">No questions asked</p>
//             </div>
//           </div>

//           {/* ===== SEARCH BOX ===== */}
//           <div className="bg-white rounded-2xl p-6 mt-12 shadow-xl max-w-4xl mx-auto relative">

//             <div className="flex items-center border rounded-xl overflow-hidden">
//               <Search className="ml-4 text-gray-400" size={20} />
//               <input
//                 type="text"
//                 placeholder="Search for Medicines..."
//                 className="flex-1 px-4 py-3 outline-none text-black"
//                 value={searchTerm}
//                 onChange={(e) => {
//                   setSearchTerm(e.target.value);
//                   setShowDropdown(true);
//                 }}
//                 onFocus={() => setShowDropdown(true)}
//               />
//               <button className="bg-green-600 text-white px-6 py-3 hover:bg-green-700">
//                 Search
//               </button>
//             </div>

//             {/* ===== DROPDOWN RESULTS ===== */}
//             {showDropdown && searchTerm && (
//               <div className="absolute left-0 right-0 bg-white shadow-lg mt-2 rounded-xl max-h-72 overflow-y-auto z-50 text-left">
//                 {filtered.length > 0 ? (
//                   filtered.map((item, index) => (
//                     <div
//                       key={index}
//                       className="px-6 py-3 hover:bg-gray-100 cursor-pointer border-b text-gray-800"
//                       onClick={() => {
//                         setSearchTerm(item);
//                         setShowDropdown(false);
//                       }}
//                     >
//                       {item}
//                     </div>
//                   ))
//                 ) : (
//                   <div className="px-6 py-3 text-gray-500">
//                     No medicines found
//                   </div>
//                 )}
//               </div>
//             )}

//             <div className="mt-6 text-gray-600 text-sm">
//               OR YOU CAN ORDER VIA
//             </div>

//             <div className="grid md:grid-cols-3 gap-4 mt-4">
//               <button className="flex items-center justify-center gap-2 border p-3 rounded-lg hover:bg-gray-100">
//                 <Phone size={18} />
//                 Order with WhatsApp
//               </button>

//               <button className="flex items-center justify-center gap-2 border p-3 rounded-lg hover:bg-gray-100">
//                 <Camera size={18} />
//                 Scan Rx
//               </button>

//               <button className="flex items-center justify-center gap-2 border p-3 rounded-lg hover:bg-gray-100">
//                 <Phone size={18} />
//                 Call us to Order
//               </button>
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* ===== BELOW SECTION ===== */}
//       <div className="py-20 text-center">
//         <h2 className="text-3xl font-semibold">
//           Shop by Categories
//         </h2>
//       </div>

//     </div>

    
    
//   );
  
// };

// export default Pharmacy;







import { useState } from "react";
import { ArrowRight, Camera, Clock3, PackageCheck, Phone, Search, ShieldCheck, Sparkles, Stethoscope } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const medicines = [
  "Dolo 650mg Strip Of 15 Tablets",
  "Ecosprin 75mg Strip Of 14 Tablets",
  "Evion 400mg Strip Of 10 Capsules",
  "Pan 40mg Strip Of 15 Tablets",
  "Paracetamol 500mg Tablets",
  "Azithromycin 500mg",
  "Cetirizine 10mg",
  "Amoxicillin 500mg",
  "Metformin 500mg",
  "Atorvastatin 10mg",
  "Calcium + Vitamin D3",
  "Vitamin B Complex",
  "ORS Sachet",
  "Ibuprofen 400mg",
  "Montelukast 10mg",
  "Pantoprazole 40mg",
  "Cough Syrup DX",
  "Multivitamin Capsules",
  "Insulin Injection",
  "Thyronorm 50mcg",
  "Crocin Advance",
  "Zincovit Tablets",
  "Digene Gel",
  "Shelcal 500",
  "Limcee Vitamin C",
  "Becosules Capsules",
  "Revital H",
  "Volini Spray",
  "Moov Cream",
  "Benadryl Syrup"
];

const categories = [
  { title: "Prescription Medicines", desc: "Trusted treatments from certified suppliers", icon: <ShieldCheck className="w-6 h-6" /> },
  { title: "Daily Essentials", desc: "Vitamins, pain relief and first-aid essentials", icon: <PackageCheck className="w-6 h-6" /> },
  { title: "Doctor Consults", desc: "Fast digital prescriptions and expert guidance", icon: <Stethoscope className="w-6 h-6" /> }
];

const benefits = [
  { title: "Same-day delivery", text: "Fast medicine delivery available in most localities." },
  { title: "Verified quality", text: "Every product is sourced through licensed pharmacy partners." },
  { title: "24/7 support", text: "Our care team helps with orders, prescriptions, and refunds." }
];

const Pharmacy = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedMedicine, setSelectedMedicine] = useState(medicines[0]);
  const navigate = useNavigate();

  const filtered = medicines.filter((item) => item.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleSelect = (item) => {
    setSearchTerm(item);
    setSelectedMedicine(item);
    setShowDropdown(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="text-xl font-bold text-blue-900">Aura Hospital</div>
          <div className="flex flex-wrap items-center gap-4 md:gap-8 text-sm font-medium text-slate-700">
            <Link to="/" className="hover:text-emerald-600">Home</Link>
            <Link to="/healthcare" className="hover:text-emerald-600">Healthcare</Link>
            <Link to="/labtests" className="hover:text-emerald-600">Lab Tests</Link>
            <Link to="/appointment" className="hover:text-emerald-600">Appointments</Link>
            <Link to="/login" className="text-blue-700 font-semibold">Login</Link>
          </div>
        </div>
      </nav>

      <section className="bg-gradient-to-br from-emerald-950 via-teal-800 to-cyan-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold mb-5">
                <Sparkles className="w-4 h-4" /> Trusted Pharmacy Care
              </div>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Order medicines quickly and get them delivered with confidence.
              </h1>
              <p className="mt-5 text-lg text-emerald-50 max-w-2xl">
                From everyday essentials to specialist prescriptions, our pharmacy services make caring for your family simple and dependable.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button className="bg-white text-emerald-800 px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-emerald-50 transition">
                  Browse medicines
                </button>
                <Link to="/appointment" className="border border-white/60 px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition">
                  Book a consultation
                </Link>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-white/20">
              <div className="flex items-center gap-3 mb-5">
                <div className="bg-white/20 p-3 rounded-2xl"><Search className="w-5 h-5" /></div>
                <div>
                  <p className="text-sm text-emerald-100">Fast search</p>
                  <h2 className="font-semibold">Find your medicine in seconds</h2>
                </div>
              </div>

              <div className="relative">
                <div className="flex items-center border border-white/20 rounded-2xl overflow-hidden bg-white">
                  <Search className="ml-4 text-slate-400" size={18} />
                  <input
                    type="text"
                    placeholder="Search for medicines..."
                    className="flex-1 px-4 py-3 outline-none text-slate-800"
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setShowDropdown(true);
                    }}
                  />
                  <button className="bg-emerald-600 text-white px-5 py-3 font-semibold">Search</button>
                </div>

                {showDropdown && searchTerm && (
                  <div className="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl max-h-60 overflow-y-auto z-50 text-left border border-slate-200">
                    {filtered.length > 0 ? filtered.map((item, index) => (
                      <div key={index} className="px-4 py-3 hover:bg-slate-100 cursor-pointer text-slate-700" onClick={() => handleSelect(item)}>
                        {item}
                      </div>
                    )) : <div className="px-4 py-3 text-slate-500">No medicines found</div>}
                  </div>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-3 mt-6">
                <button className="flex items-center justify-center gap-2 border border-white/20 rounded-2xl py-3 hover:bg-white/10 transition">
                  <Phone className="w-4 h-4" /> WhatsApp order
                </button>
                <button className="flex items-center justify-center gap-2 border border-white/20 rounded-2xl py-3 hover:bg-white/10 transition">
                  <Camera className="w-4 h-4" /> Scan prescription
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8">
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Recommended</p>
            <h2 className="text-2xl font-bold mt-2">{selectedMedicine}</h2>
            <p className="text-slate-500 mt-2">Fast-moving medicine with easy home delivery and secure packaging.</p>
            <div className="mt-6 flex items-end justify-between">
              <div>
                <p className="text-sm text-slate-500">Starting from</p>
                <p className="text-3xl font-bold text-emerald-600">₹24.10</p>
              </div>
              <button
                className="bg-emerald-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-emerald-700 transition"
                onClick={() => navigate("/billing", { state: { patientName: "Guest User", services: [{ service: `${selectedMedicine} (Pharmacy)`, price: 24.1 }] } })}
              >
                Add to cart
              </button>
            </div>
            <div className="mt-6 flex items-center gap-2 text-sm text-slate-600">
              <Clock3 className="w-4 h-4 text-emerald-600" /> Delivery by today before 11:00 PM
            </div>
          </div>

          <div className="space-y-4">
            {benefits.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 flex gap-4">
                <div className="bg-emerald-100 text-emerald-700 p-3 rounded-2xl h-fit">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">{item.title}</h3>
                  <p className="text-sm text-slate-600 mt-1">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex items-center justify-between mb-7">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Pharmacy services</p>
            <h2 className="text-3xl font-bold text-slate-900">Everything you need for everyday care</h2>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((item, index) => (
            <div key={index} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-blue-50 text-blue-700 rounded-2xl flex items-center justify-center mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-slate-600 mt-2">{item.desc}</p>
              <button className="mt-5 flex items-center gap-2 text-emerald-600 font-semibold">
                Explore now <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="bg-gradient-to-r from-blue-900 to-cyan-700 rounded-3xl p-8 md:p-10 text-white shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-100">Patient trust</p>
              <h3 className="text-2xl md:text-3xl font-bold mt-2">Reliable medicine delivery backed by the expertise of Aura Hospital.</h3>
            </div>
            <Link to="/login" className="bg-white text-blue-900 px-6 py-3 rounded-full font-semibold hover:bg-slate-100 transition">
              Sign in to order
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pharmacy;