import { useState } from "react";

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
  { name: "Dengue NS1 Antigen", params: "1 Parameter", price: 500 },
  { name: "Malaria Test", params: "1 Parameter", price: 200 },
  { name: "Typhoid Test", params: "1 Parameter", price: 350 },
  { name: "COVID-19 RT-PCR", params: "1 Parameter", price: 700 },
  { name: "CRP (C-Reactive Protein)", params: "1 Parameter", price: 450 },
  { name: "ESR Test", params: "1 Parameter", price: 150 },
  { name: "Ferritin Test", params: "1 Parameter", price: 550 },
  { name: "Iron Studies", params: "3 Parameters", price: 650 },
  { name: "Calcium Test", params: "1 Parameter", price: 200 },
  { name: "Uric Acid Test", params: "1 Parameter", price: 180 },
  { name: "Electrolytes Panel", params: "3 Parameters", price: 300 },
  { name: "Prolactin Test", params: "1 Parameter", price: 400 },
  { name: "Testosterone Test", params: "1 Parameter", price: 700 },
  { name: "Progesterone Test", params: "1 Parameter", price: 600 },
  { name: "FSH Test", params: "1 Parameter", price: 450 },
  { name: "LH Test", params: "1 Parameter", price: 450 },
  { name: "Insulin Test", params: "1 Parameter", price: 500 },
  { name: "Amylase Test", params: "1 Parameter", price: 300 },
  { name: "Lipase Test", params: "1 Parameter", price: 350 },
  { name: "Troponin Test", params: "1 Parameter", price: 900 },
  { name: "D-Dimer Test", params: "1 Parameter", price: 850 },
  { name: "PT INR Test", params: "1 Parameter", price: 250 },
  { name: "APTT Test", params: "1 Parameter", price: 300 },
  { name: "HIV Test", params: "1 Parameter", price: 400 },
  { name: "Hepatitis B Test", params: "1 Parameter", price: 350 },
  { name: "Hepatitis C Test", params: "1 Parameter", price: 400 },
  { name: "PSA Test", params: "1 Parameter", price: 700 },
  { name: "Pregnancy Test (Beta HCG)", params: "1 Parameter", price: 300 },
  { name: "Allergy Panel", params: "10 Parameters", price: 1200 },
  { name: "Stool Examination", params: "5 Parameters", price: 200 },
  { name: "Blood Culture Test", params: "1 Parameter", price: 800 },
  { name: "ANA Test", params: "1 Parameter", price: 900 },
  { name: "Rheumatoid Factor Test", params: "1 Parameter", price: 500 },
  { name: "Coagulation Profile", params: "3 Parameters", price: 600 },
  { name: "Thyroid Antibody Test", params: "2 Parameters", price: 700 },
  { name: "Glucose Tolerance Test", params: "3 Parameters", price: 500 },
  { name: "Creatinine Test", params: "1 Parameter", price: 150 },
  { name: "Bilirubin Test", params: "1 Parameter", price: 200 },

  // extra tests (to make 70)
  { name: "Cortisol Test", params: "1 Parameter", price: 650 },
  { name: "Homocysteine Test", params: "1 Parameter", price: 750 },
  { name: "Magnesium Test", params: "1 Parameter", price: 250 },
  { name: "Phosphorus Test", params: "1 Parameter", price: 250 },
  { name: "Zinc Test", params: "1 Parameter", price: 500 },
  { name: "Copper Test", params: "1 Parameter", price: 550 },
  { name: "Lead Test", params: "1 Parameter", price: 900 },
  { name: "Arsenic Test", params: "1 Parameter", price: 950 },
  { name: "Nickel Test", params: "1 Parameter", price: 700 },
  { name: "Chromium Test", params: "1 Parameter", price: 700 },
  { name: "Vitamin A Test", params: "1 Parameter", price: 850 },
  { name: "Vitamin E Test", params: "1 Parameter", price: 850 },
  { name: "Folate Test", params: "1 Parameter", price: 600 },
  { name: "Anti-CCP Test", params: "1 Parameter", price: 900 },
  { name: "Anti-TPO Test", params: "1 Parameter", price: 700 },
  { name: "Insulin Resistance Test", params: "2 Parameters", price: 800 },
  { name: "Cardiac Risk Markers", params: "5 Parameters", price: 1000 },
  { name: "Cancer Screening Panel", params: "8 Parameters", price: 2000 },
  { name: "Full Body Checkup", params: "50 Parameters", price: 2500 },
  { name: "Basic Health Package", params: "20 Parameters", price: 999 }
];

const LabTests = () => {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  const filteredTests = testsData.filter((test) =>
    test.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (test) => {
    setCart([...cart, test.name]);
  };

  const removeFromCart = (test) => {
    setCart(cart.filter((item) => item !== test.name));
  };

  const isInCart = (name) => cart.includes(name);

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      {/* TOP CART */}
      <div className="flex justify-end mb-6">
        <div className="flex items-center gap-4 bg-white px-4 py-2 rounded shadow">
          🛒 Cart ({cart.length})
          <span>|</span>
          👤 Sign In
        </div>
      </div>

      <h1 className="text-3xl font-bold mb-6 text-center">
        Book Lab Tests
      </h1>

      <input
        type="text"
        placeholder="Search lab tests..."
        className="w-full p-3 mb-8 border rounded-lg"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid md:grid-cols-3 gap-6">
        {filteredTests.map((test, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow">

            <h2 className="font-semibold text-lg">{test.name}</h2>
            <p className="text-gray-500 text-sm">{test.params}</p>
            <p className="text-xl font-bold mt-2">₹{test.price}</p>

            <div className="flex gap-3 mt-4">
              {isInCart(test.name) ? (
                <button
                  onClick={() => removeFromCart(test)}
                  className="bg-orange-500 text-white px-4 py-2 rounded"
                >
                  Remove
                </button>
              ) : (
                <button
                  onClick={() => addToCart(test)}
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Add to Cart
                </button>
              )}

              <button className="border px-4 py-2 rounded">
                Compare
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default LabTests;