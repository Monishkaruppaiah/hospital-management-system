import { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { Receipt, CreditCard, Download, CheckCircle, Plus, Trash2, Shield } from "lucide-react";

const Billing = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [patientName, setPatientName] = useState("");
  const [services, setServices] = useState([
    { service: "", price: 0 }
  ]);
  const [isPaid, setIsPaid] = useState(false);

  useEffect(() => {
    if (location.state) {
      if (location.state.patientName) setPatientName(location.state.patientName);
      if (location.state.services && location.state.services.length > 0) {
        setServices(location.state.services);
      }
    }
  }, [location.state]);

  const GST_PERCENT = 5;

  const handleServiceChange = (index, field, value) => {
    const updatedServices = [...services];
    updatedServices[index][field] =
      field === "price" ? Number(value) : value;
    setServices(updatedServices);
  };

  const addService = () => {
    setServices([...services, { service: "", price: 0 }]);
  };

  const removeService = (index) => {
    const updatedServices = services.filter((_, i) => i !== index);
    setServices(updatedServices);
  };

  const subtotal = services.reduce((acc, curr) => acc + (Number(curr.price) || 0), 0);
  const gstAmount = (subtotal * GST_PERCENT) / 100;
  const total = subtotal + gstAmount;

  const handlePayment = () => {
    if (!patientName || subtotal === 0) {
      alert("Please enter a patient name and valid services before paying.");
      return;
    }
    setIsPaid(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      {/* Navigation matching other premium pages */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-teal-800 text-white pb-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-teal-300 opacity-10 rounded-full blur-3xl"></div>
        </div>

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
            <Link to="/appointment" className="hover:text-teal-300 transition-colors">Appointment</Link>
            <Link to="/doctors" className="hover:text-teal-300 transition-colors">Doctors</Link>
            <Link to="/pharmacy" className="hover:text-teal-300 transition-colors">Pharmacy</Link>
            <Link to="/billing" className="text-teal-300 border-b-2 border-teal-300 pb-1">Billing</Link>
          </div>
        </nav>
        
        {/* Header Hero */}
        <div className="relative z-10 py-12 px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">Checkout & Billing</h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">Fast, secure, and transparent digital payments for your healthcare needs.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 -mt-8 relative z-20">
        {isPaid ? (
          <div className="bg-white rounded-3xl shadow-2xl p-12 text-center max-w-2xl mx-auto border border-gray-100">
            <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={48} />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Payment Successful!</h2>
            <p className="text-gray-500 mb-8 text-lg">Thank you, <span className="font-bold text-gray-800">{patientName}</span>. Your payment of <span className="font-bold text-blue-600">₹{total.toFixed(2)}</span> has been securely processed.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button 
                onClick={() => window.print()}
                className="bg-gray-50 border border-gray-200 text-gray-700 px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition flex items-center justify-center gap-2"
              >
                <Download size={20} /> Download Receipt
              </button>
              <button 
                onClick={() => navigate('/')}
                className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition"
              >
                Return to Home
              </button>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* INVOICE EDIT SECTION */}
            <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl shadow-blue-900/5 p-8 border border-gray-100">
              <div className="flex items-center gap-4 mb-8 pb-6 border-b">
                 <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                    <Receipt size={24} />
                 </div>
                 <h2 className="text-2xl font-bold text-gray-800">Invoice Details</h2>
              </div>

              <div className="mb-8">
                <label className="block font-bold text-gray-700 mb-2">Patient / Customer Name *</label>
                <input
                  type="text"
                  placeholder="Enter name"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-teal-500 outline-none transition font-medium text-gray-800"
                />
              </div>

              <h3 className="text-lg font-bold text-gray-800 mb-4">Itemized Services</h3>
              <div className="space-y-4">
                {services.map((item, index) => (
                  <div key={index} className="flex flex-col sm:flex-row gap-4 items-center bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <div className="flex-1 w-full relative">
                      <input
                        type="text"
                        placeholder="Service / Item Description"
                        value={item.service}
                        onChange={(e) => handleServiceChange(index, "service", e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-teal-500 transition font-medium text-gray-800"
                      />
                    </div>
                    <div className="w-full sm:w-40 flex items-center bg-white border border-gray-200 rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-teal-500 transition">
                      <span className="text-gray-500 font-bold mr-1">₹</span>
                      <input
                        type="number"
                        placeholder="0"
                        value={item.price}
                        onChange={(e) => handleServiceChange(index, "price", e.target.value)}
                        className="w-full bg-transparent border-none outline-none font-bold text-gray-800 text-right appearance-none"
                      />
                    </div>
                    <button
                      onClick={() => removeService(index)}
                      className="w-12 h-12 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-lg flex items-center justify-center transition border border-red-100 shrink-0"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))}
              </div>

              <button
                onClick={addService}
                className="mt-6 flex items-center gap-2 text-teal-600 font-bold hover:text-teal-700 transition px-5 py-3 bg-teal-50 hover:bg-teal-100 rounded-lg border border-teal-100"
              >
                <Plus size={20} /> Add Another Item
              </button>
            </div>

            {/* ORDER SUMMARY SECTION */}
            <div className="bg-white rounded-3xl shadow-xl shadow-blue-900/5 p-8 border border-gray-100 h-fit sticky top-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-4 shrink-0">Payment Summary</h2>
              
              <div className="space-y-4 text-gray-600 font-medium mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-gray-800">₹ {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST ({GST_PERCENT}%)</span>
                  <span className="text-gray-800">₹ {gstAmount.toFixed(2)}</span>
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-gray-100 mb-8">
                <div className="flex flex-col items-center">
                  <span className="text-sm font-bold text-gray-500 mb-1 tracking-widest uppercase">Total Due</span>
                  <span className="text-4xl font-black text-blue-700">₹ {total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handlePayment}
                className="w-full bg-gradient-to-r from-blue-700 to-teal-600 hover:from-blue-800 hover:to-teal-700 text-white py-4 rounded-xl text-lg font-bold shadow-lg transition-transform hover:-translate-y-1 hover:shadow-2xl flex justify-center items-center gap-2"
              >
                <CreditCard size={24} /> Complete Payment
              </button>
              
              <p className="text-center text-sm font-medium text-gray-400 mt-6 flex justify-center items-center gap-1.5">
                <Shield size={16} /> Secure Encrypted Transaction
              </p>
            </div>
            
          </div>
        )}
      </div>
    </div>
  );
};

export default Billing;





// import { useState } from "react";

// const Billing = () => {
//   const [patientName, setPatientName] = useState("");
//   const [services, setServices] = useState([
//     { service: "", price: 0 }
//   ]);

//   const GST_PERCENT = 5;

//   const handleServiceChange = (index, field, value) => {
//     const updatedServices = [...services];
//     updatedServices[index][field] =
//       field === "price" ? Number(value) : value;
//     setServices(updatedServices);
//   };

//   const addService = () => {
//     setServices([...services, { service: "", price: 0 }]);
//   };

//   const removeService = (index) => {
//     const updatedServices = services.filter((_, i) => i !== index);
//     setServices(updatedServices);
//   };

//   const subtotal = services.reduce((acc, curr) => acc + curr.price, 0);
//   const gstAmount = (subtotal * GST_PERCENT) / 100;
//   const total = subtotal + gstAmount;

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-xl p-8">
//         <h2 className="text-3xl font-bold mb-6 text-blue-600">
//           Hospital Billing System
//         </h2>

//         {/* Patient Name */}
//         <div className="mb-6">
//           <label className="block font-medium mb-2">
//             Patient Name
//           </label>
//           <input
//             type="text"
//             placeholder="Enter patient name"
//             value={patientName}
//             onChange={(e) => setPatientName(e.target.value)}
//             className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
//           />
//         </div>

//         {/* Services */}
//         <h3 className="text-xl font-semibold mb-4">Services</h3>

//         {services.map((item, index) => (
//           <div
//             key={index}
//             className="grid grid-cols-12 gap-4 mb-4 items-center"
//           >
//             <input
//               type="text"
//               placeholder="Service Name"
//               value={item.service}
//               onChange={(e) =>
//                 handleServiceChange(index, "service", e.target.value)
//               }
//               className="col-span-6 border rounded-lg p-2"
//             />

//             <input
//               type="number"
//               placeholder="Price"
//               value={item.price}
//               onChange={(e) =>
//                 handleServiceChange(index, "price", e.target.value)
//               }
//               className="col-span-4 border rounded-lg p-2"
//             />

//             <button
//               onClick={() => removeService(index)}
//               className="col-span-2 bg-red-500 text-white rounded-lg p-2 hover:bg-red-600"
//             >
//               Remove
//             </button>
//           </div>
//         ))}

//         <button
//           onClick={addService}
//           className="mb-6 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
//         >
//           + Add Service
//         </button>

//         {/* Summary */}
//         <div className="border-t pt-6">
//           <div className="flex justify-between mb-2">
//             <span>Subtotal</span>
//             <span>₹ {subtotal}</span>
//           </div>

//           <div className="flex justify-between mb-2">
//             <span>GST (5%)</span>
//             <span>₹ {gstAmount.toFixed(2)}</span>
//           </div>

//           <div className="flex justify-between font-bold text-lg border-t pt-2">
//             <span>Total</span>
//             <span>₹ {total.toFixed(2)}</span>
//           </div>
//         </div>

//         {/* Generate Button */}
//         <button
//           className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg text-lg hover:bg-blue-700"
//         >
//           Generate Bill
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Billing;