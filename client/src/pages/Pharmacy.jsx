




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
import { Search, Phone, Camera } from "lucide-react";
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

const Pharmacy = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const navigate = useNavigate();

const filtered = medicines.filter((item) =>
  item.toLowerCase().includes(searchTerm.toLowerCase())
);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ===== WHITE TOP MENU BAR ===== */}
      {/* <div className="bg-white shadow-sm border-b"> */}
        {/* <div className="max-w-7xl mx-auto px-6 py-4 flex justify-center gap-10 text-gray-700 font-medium">
         
          <div className="hover:text-green-600 cursor-pointer">Medicine</div>
          <div className="hover:text-green-600 cursor-pointer">Healthcare ▼</div>
          <div className="hover:text-green-600 cursor-pointer">Lab Tests ▼</div>
          <div className="hover:text-green-600 cursor-pointer">PLUS</div>
          <div className="hover:text-green-600 cursor-pointer">Health Blogs</div>
        </div>
      </div> */}
  <div className="bg-white shadow-sm border-b">
  <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

    {/* LEFT (empty for spacing) */}
   <div className="text-xl font-bold text-blue-900 whitespace-nowrap">
      Aura Hospital
    </div>

    {/* CENTER MENU */}
    <div className="flex gap-12 text-gray-700 font-medium whitespace-nowrap">
      <Link to="/" className="hover:text-green-600">Home</Link>

      <Link to="/healthcare" className="hover:text-green-600">
        Healthcare ▼
      </Link>

      <Link to="/labtests" className="hover:text-green-600">
        Lab Tests ▼
      </Link>

      <div className="hover:text-green-600 cursor-pointer">
        PLUS
      </div>

      <div className="hover:text-green-600 cursor-pointer">
        Health Blogs
      </div>
    </div>

    {/* RIGHT LOGIN */}
    <div className="w-1/4 flex justify-end">
      <Link
        to="/login"
        className="text-blue-700 font-semibold whitespace-nowrap"
      >
        Login
      </Link>
    </div>

  </div>
</div>

      {/* <nav className="flex justify-between items-center px-12 py-6">
        <div className="hidden md:flex space-x-8">
                  <Link to="/" className="hover:text-green-600 cursor-pointer">Home</Link>
                  <Link to="/appointment" className="hover:text-green-600 cursor-pointer">Appointment</Link>
                  <Link to="/billing" className="hover:text-green-600 cursor-pointer">Billing</Link>
                  <Link to="/doctors" className="hover:text-green-600 cursor-pointer">Doctors</Link>
                  <Link to="/pharmacy" className="hover:text-green-600 cursor-pointer">Pharmacy</Link>
               
                </div>
                </nav>
       */}

      {/* ===== HERO SECTION ===== */}
      <div className="bg-gradient-to-r from-green-900 to-teal-700 text-white py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">

          <h1 className="text-4xl md:text-5xl font-bold">
            Get Medicines Fast{" "}
            <span className="text-yellow-400">
              with Superfast Delivery
            </span>{" "}
            in your city
          </h1>

          <p className="mt-4 text-lg opacity-90">
            ONLY ON HOSPITALAI PHARMACY
          </p>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white/10 p-6 rounded-xl backdrop-blur-md">
              <h3 className="font-semibold text-lg">Cash on Delivery</h3>
              <p className="text-sm opacity-80">On all your orders</p>
            </div>

            <div className="bg-white/10 p-6 rounded-xl backdrop-blur-md">
              <h3 className="font-semibold text-lg">Express Delivery</h3>
              <p className="text-sm opacity-80">Free & fast in your city</p>
            </div>

            <div className="bg-white/10 p-6 rounded-xl backdrop-blur-md">
              <h3 className="font-semibold text-lg">Easy Returns</h3>
              <p className="text-sm opacity-80">No questions asked</p>
            </div>
          </div>

          {/* SEARCH BOX */}
          <div className="bg-white rounded-2xl p-6 mt-12 shadow-xl max-w-4xl mx-auto relative">
            <div className="flex items-center border rounded-xl overflow-hidden">
              <Search className="ml-4 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search for Medicines..."
                className="flex-1 px-4 py-3 outline-none text-black"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowDropdown(true);
                }}
              />
              <button className="bg-green-600 text-white px-6 py-3">
                Search
              </button>
            </div>
            {searchTerm && filtered.length > 0 && (
  <div className="bg-white py-16">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

      <div>
        <img
          src=""
          alt="medicine"
          className="w-80 rounded-lg shadow"
        />
      </div>

      <div>
        <h2 className="text-3xl font-semibold">
          {filtered[0]}
        </h2>

        <p className="text-gray-500 mt-2">
          14 Tablet(s) in Strip
        </p>

        <p className="text-green-600 text-2xl font-bold mt-4">
          ₹24.10
        </p>

        <button 
          className="bg-green-600 hover:bg-green-700 transition text-white font-bold px-8 py-3 mt-6 rounded-lg shadow-lg"
          onClick={() => {
            navigate('/billing', {
              state: {
                patientName: "Guest User",
                services: [
                  { service: `${filtered[0]} (Pharmacy)`, price: 24.10 }
                ]
              }
            });
          }}
        >
          Add To Cart & Checkout
        </button>

        <p className="mt-6 text-gray-500">
          Delivery by Today before 11:00 pm
        </p>

      </div>

    </div>
  </div>
)}

            {/* DROPDOWN */}
            {showDropdown && searchTerm && (
              <div className="absolute left-0 right-0 bg-white shadow-lg mt-2 rounded-xl max-h-72 overflow-y-auto z-50 text-left">
                {filtered.length > 0 ? (
                  filtered.map((item, index) => (
                    <div
                      key={index}
                      className="px-6 py-3 hover:bg-gray-100 cursor-pointer border-b text-gray-800"
                      onClick={() => {
                        setSearchTerm(item);
                        setShowDropdown(false);
                      }}
                    >
                      {item}
                    </div>
                  ))
                ) : (
                  <div className="px-6 py-3 text-gray-500">
                    No medicines found
                  </div>
                )}
              </div>
            )}
          </div>
           </div>
      </div>

{/* ================= TESTIMONIALS SECTION ================= */}
<div className="mt-20 bg-gray-100 py-16 px-6">

  <div className="max-w-6xl mx-auto">

    {/* Header with avatar */}
    <div className="flex items-center gap-4 mb-12">
      <img
        src="https://cdn-icons-png.flaticon.com/512/921/921347.png"
        alt="customers"
        className="w-14 h-14 rounded-full"
      />
      <h2 className="text-2xl font-bold text-gray-800">
        See What Our Customers Have to Say About Us
      </h2>
    </div>

    {/* Quote icon */}
    <div className="text-6xl text-gray-300 mb-6">“</div>

    {/* Cards */}
    <div className="grid md:grid-cols-4 gap-8">

      {[
        {
          name: "Amit",
          city: "Kolkata",
          text: "I recently tried the pharmacy app for ordering my medicines and to my surprise the delivery was very quick! Also medicine was packed properly."
        },
        {
          name: "Rajdeep",
          city: "Delhi",
          text: "I was not really sure about online order process but this pharmacy made it very easy and smooth."
        },
        {
          name: "Alina",
          city: "Bengaluru",
          text: "My mother’s daily medicine was not available nearby. Found it easily online."
        },
        {
          name: "Rajesh",
          city: "Mumbai",
          text: "The order process is very simple and easy and discounts are really good."
        }
      ].map((item, index) => (
        <div
          key={index}
          className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition"
        >
          <h3 className="font-semibold text-gray-800">
            {item.name}
          </h3>
          <p className="text-sm text-gray-500 mb-3">
            {item.city}
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            {item.text}
          </p>
        </div>
      ))}

    </div>

  </div>
</div>

       
         {/* ================= FAQ ================= */}
          <div className="mt-16 max-w-4xl mx-auto space-y-6 text-left">
            <details className="bg-white text-gray-800 p-6 rounded-xl shadow-lg">
              <summary className="font-semibold cursor-pointer">
                Is buying medicines online safe?
              </summary>
              <p className="mt-4 text-sm text-gray-600">
                Absolutely! All our medicines undergo a three-step quality check process to ensure they are of high quality.
We source our products only from licensed retail pharmacies.
PharmEasy is used by 5M+ users across 1200+ cities in India incl. Bangalore, Delhi, Mumbai, Kolkata, Hyderabad, Gurgaon, Noida, Pune, etc. for purchasing medicines online.
              </p>
            </details>

            <details className="bg-white text-gray-800 p-6 rounded-xl shadow-lg">
              <summary className="font-semibold cursor-pointer">
                Why choose us for your medicine home delivery?
              </summary>
              <ul className="mt-4 text-sm text-gray-600 list-disc list-inside">
                <li>Used by 5M+ customers</li>
                <li>Delivery in 24-48 hours</li>
                <li>Verified medicines</li>
                <li>Best discounts</li>
                <li>24/7 customer support</li>
                <li>Over 1L+ Products for you to select from</li>
                  <li>Attractive deals and e-wallet cashbacks</li>
              </ul>
            </details>

            
            <details className="bg-white text-gray-800 p-6 rounded-xl shadow-lg">
              <summary className="font-semibold cursor-pointer">
                How do i order medicines from PharmEasy?
              </summary>
              <ul className="mt-4 text-sm text-gray-600 list-disc list-inside">
                <li>Visit our website or open our online medicine app on your phone.</li>
                <li>Upload a valid doctor’s prescription and search from our list of medicines.</li>
                <li>VEnter the address where you want your package to be delivered.</li>
                <li>Our partner retailer will call you to confirm the order.</li>
                <li>The medicine is packed by the pharmacist.</li>
                <li>Our delivery person will deliver the package at your doorstep.</li>
                  
              </ul>
            </details>

                   <details className="bg-white text-gray-800 p-6 rounded-xl shadow-lg">
              <summary className="font-semibold cursor-pointer">
                When will PharmEasy deliver my medicines?
              </summary>
              <ul className="mt-4 text-sm text-gray-600 list-disc list-inside">
                <li>Once you purchase your medicines online with us, you will get it within 24-48* hours.</li>

              </ul>
            </details>

            
                   <details className="bg-white text-gray-800 p-6 rounded-xl shadow-lg">
              <summary className="font-semibold cursor-pointer">
                Do I get discount/cashback while  ordering medicines online  with PharmEasy?
              </summary>
              <ul className="mt-4 text-sm text-gray-600 list-disc list-inside">
                <li>Yes, you can get huge discounts and massive e-wallet cashback on purchasing medicines.</li>

              </ul>
            </details>


                    <details className="bg-white text-gray-800 p-6 rounded-xl shadow-lg">
              <summary className="font-semibold cursor-pointer">
                If a medicines that I want to order is currently unavailable then what should I do?
              </summary>
              <ul className="mt-4 text-sm text-gray-600 list-disc list-inside">
                <li>You can log in from the PharmEasy app and click on the ‘Notify Me’ option for that particular product or medicine. You will be notified as soon as the product is back in stock.</li>

              </ul>
            </details>
     </div>
</div>
    
  );
};

export default Pharmacy;