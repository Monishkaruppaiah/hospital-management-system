import { useState } from "react";
import { ArrowRight, Clock3, CreditCard, Microscope, ShoppingCart, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const testsData = [
  { name: "Complete Blood Count (CBC)", params: "24 Parameters", price: 250 },
  { name: "HbA1c (Glycosylated Hemoglobin)", params: "2 Parameters", price: 340 },
  { name: "Thyroid Profile Total", params: "3 Parameters", price: 340 },
  { name: "Urine Routine Test", params: "16 Parameters", price: 120 },
  { name: "Glucose Fasting & Post Meal", params: "2 Parameters", price: 150 },
  { name: "Liver Function Test (LFT)", params: "12 Parameters", price: 430 },
  { name: "Kidney Function Test (KFT)", params: "10 Parameters", price: 400 },
  { name: "Lipid Profile", params: "8 Parameters", price: 300 },
  { name: "Vitamin D Test", params: "1 Parameter", price: 800 },
  { name: "Vitamin B12 Test", params: "1 Parameter", price: 600 },
  { name: "Blood Group Test", params: "1 Parameter", price: 100 },
  { name: "Full Body Checkup", params: "50 Parameters", price: 2500 },
  { name: "Basic Health Package", params: "20 Parameters", price: 999 },
  { name: "COVID-19 RT-PCR", params: "1 Parameter", price: 700 },
  { name: "Dengue NS1 Antigen", params: "1 Parameter", price: 500 }
];

const featuredPackages = [
  { title: "Wellness Screening", desc: "CBC, thyroid, sugar, and vitamin profile", price: "₹999" },
  { title: "Cardiac Check", desc: "Lipid profile, CRP, and ECG guidance", price: "₹1,499" },
  { title: "Comprehensive Health", desc: "Full body package with fast report turnaround", price: "₹2,499" }
];

const LabTests = () => {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  const filteredTests = testsData.filter((test) => test.name.toLowerCase().includes(search.toLowerCase()));
  const selectedTests = testsData.filter((test) => cart.includes(test.name));
  const subtotal = selectedTests.reduce((sum, test) => sum + test.price, 0);
  const gstAmount = subtotal * 0.05;
  const total = subtotal + gstAmount;

  const addToCart = (test) => {
    if (!cart.includes(test.name)) {
      setCart([...cart, test.name]);
    }
  };

  const removeFromCart = (test) => {
    setCart(cart.filter((item) => item !== test.name));
  };

  const isInCart = (name) => cart.includes(name);

  const handleCheckout = () => {
    if (selectedTests.length === 0) return;

    navigate("/billing", {
      state: {
        patientName: "Guest User",
        services: selectedTests.map((test) => ({ service: test.name, price: test.price }))
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <section className="bg-gradient-to-br from-blue-950 via-slate-800 to-cyan-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold mb-5">
                <Sparkles className="w-4 h-4" /> Precision diagnostics
              </div>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Book trusted lab tests from the comfort of your home.
              </h1>
              <p className="mt-5 text-lg text-sky-100 max-w-2xl">
                Choose from essential screenings, wellness packages, and specialist diagnostics with fast collection and reliable reporting.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/appointment" className="bg-white text-blue-800 px-6 py-3 rounded-full font-semibold hover:bg-slate-100 transition">
                  Schedule a visit
                </Link>
                <Link to="/pharmacy" className="border border-white/60 px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition">
                  View pharmacy care
                </Link>
              </div>
            </div>

            <div className="bg-white/10 rounded-3xl p-6 border border-white/20 backdrop-blur-lg shadow-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-white/20 p-3 rounded-2xl"><Microscope className="w-6 h-6" /></div>
                <div>
                  <p className="text-sm text-sky-100">Fast and clear</p>
                  <h2 className="font-semibold text-lg">Home sample collection available</h2>
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-3 text-sm">
                <div className="bg-white/10 rounded-2xl p-3">
                  <p className="font-semibold">24 hrs</p>
                  <p className="text-sky-100">report window</p>
                </div>
                <div className="bg-white/10 rounded-2xl p-3">
                  <p className="font-semibold">Certified</p>
                  <p className="text-sky-100">lab partners</p>
                </div>
                <div className="bg-white/10 rounded-2xl p-3">
                  <p className="font-semibold">Easy</p>
                  <p className="text-sky-100">online booking</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid lg:grid-cols-[1fr_280px] gap-8">
          <div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-600 font-semibold">Choose a test</p>
                <h2 className="text-3xl font-bold">Popular diagnostics and checkups</h2>
              </div>
              <input
                type="text"
                placeholder="Search tests..."
                className="w-full md:w-80 border border-slate-300 rounded-full px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-500 bg-white"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-8">
              {featuredPackages.map((pkg, index) => (
                <div key={index} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                  <h3 className="font-semibold text-lg">{pkg.title}</h3>
                  <p className="text-sm text-slate-600 mt-2">{pkg.desc}</p>
                  <p className="text-emerald-600 font-semibold mt-4">{pkg.price}</p>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredTests.map((test, index) => (
                <div key={index} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-lg">{test.name}</h3>
                      <p className="text-sm text-slate-500 mt-1">{test.params}</p>
                    </div>
                    <span className="bg-cyan-50 text-cyan-700 px-3 py-1 rounded-full text-sm font-semibold">{test.price}</span>
                  </div>
                  <div className="mt-5 flex gap-3">
                    {isInCart(test.name) ? (
                      <button onClick={() => removeFromCart(test)} className="bg-orange-500 text-white px-4 py-2 rounded-full font-semibold">Remove</button>
                    ) : (
                      <button onClick={() => addToCart(test)} className="bg-blue-600 text-white px-4 py-2 rounded-full font-semibold">Add to cart</button>
                    )}
                    <button className="border border-slate-300 px-4 py-2 rounded-full font-semibold">Compare</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 h-fit lg:sticky lg:top-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="bg-emerald-100 text-emerald-700 p-3 rounded-2xl"><ShoppingCart className="w-5 h-5" /></div>
              <div>
                <p className="font-semibold">Payment summary</p>
                <p className="text-sm text-slate-600">{cart.length} selected test(s)</p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              {selectedTests.length > 0 ? selectedTests.map((item, index) => (
                <div key={index} className="bg-slate-50 rounded-2xl p-3 text-sm text-slate-700 flex items-center justify-between gap-3">
                  <span>{item.name}</span>
                  <span className="font-semibold text-slate-900">₹{item.price}</span>
                </div>
              )) : <p className="text-sm text-slate-500">Add tests to see your payment summary here.</p>}
            </div>

            <div className="border-t border-slate-200 pt-4 space-y-2 text-sm text-slate-600">
              <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal}</span></div>
              <div className="flex justify-between"><span>GST (5%)</span><span>₹{gstAmount.toFixed(2)}</span></div>
              <div className="flex justify-between font-semibold text-slate-900 text-base pt-2"><span>Total</span><span>₹{total.toFixed(2)}</span></div>
            </div>

            <button
              onClick={handleCheckout}
              disabled={selectedTests.length === 0}
              className="w-full mt-6 flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-full font-semibold hover:bg-blue-700 transition disabled:bg-slate-300 disabled:cursor-not-allowed"
            >
              <CreditCard className="w-4 h-4" /> Proceed to payment
            </button>

            <div className="mt-6 flex items-center gap-2 text-sm text-slate-600">
              <Clock3 className="w-4 h-4 text-cyan-600" /> Sample collection at your convenience
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default LabTests;