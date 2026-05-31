import React from "react";

const healthcare = [
  { name: "Must Haves", img: "/images/musthave.png", offer: "" },
  { name: "Vitamin Store", img: "/images/vitamin.png", offer: "Upto 80% off" },
  { name: "Personal Care", img: "/images/personal.png", offer: "Upto 80% off" },
  { name: "Health Concerns", img: "/images/health.png", offer: "Upto 65% off" },
  { name: "Diabetes Essentials", img: "/images/diabetes.png", offer: "Upto 65% off" },
  { name: "Health Food and Drinks", img: "/images/food.png", offer: "Upto 57% off" },
  { name: "Heart Care", img: "/images/heart.png", offer: "" },
  { name: "Ayurvedic Care", img: "/images/ayurvedic.png", offer: "Upto 70% off" },
  { name: "Mother and Baby Care", img: "/images/baby.png", offer: "Upto 50% off" },
  { name: "Mobility & Elderly Care", img: "/images/mobility.png", offer: "Upto 45% off" },
  { name: "Sports Nutrition", img: "/images/sports.png", offer: "" },
  { name: "Healthcare Devices", img: "/images/device.png", offer: "Upto 65% off" },
  { name: "Skin Care", img: "/images/skincare.png", offer: "Upto 50% off" },
  { name: "New Age Store", img: "/images/newage.png", offer: "" },
  { name: "Sexual Wellness", img: "/images/wellness.png", offer: "Upto 53% off" },
  { name: "Explore More", img: "/images/explore.png", offer: "" }
];

const Healthcare = () => {
  return (
    <div className="py-16 px-6 bg-gray-50">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-3xl font-semibold mb-10">
          Shop by Healthcare Categories
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {healthcare.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-white p-6 rounded-xl border hover:shadow-lg"
            >

              <div className="flex items-center gap-4">

                <img
                  src={item.img}
                  alt={item.name}
                  className="w-14 h-14 object-contain"
                />

                <h3 className="font-medium text-lg">
                  {item.name}
                </h3>

              </div>

              {item.offer && (
                <span className="text-green-600 text-sm font-semibold">
                  {item.offer}
                </span>
              )}

            </div>
          ))}

        </div>

      </div>

    </div>
  );
};

export default Healthcare;