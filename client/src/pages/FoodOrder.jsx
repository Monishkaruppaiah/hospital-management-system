import { useState } from "react";

const FoodOrder = () => {
  const categories = ["Breakfast", "Lunch", "Beverages", "Diet Food"];

  const foodData = {
    Breakfast: Array.from({ length: 20 }, (_, i) => ({
      id: i + 1,
      name: `Breakfast Item ${i + 1}`,
      price: 50 + i * 5,
      image: "https://source.unsplash.com/300x200/?breakfast",
    })),
    Lunch: Array.from({ length: 20 }, (_, i) => ({
      id: i + 1,
      name: `Lunch Item ${i + 1}`,
      price: 100 + i * 10,
      image: "https://source.unsplash.com/300x200/?lunch",
    })),
    Beverages: Array.from({ length: 20 }, (_, i) => ({
      id: i + 1,
      name: `Drink ${i + 1}`,
      price: 30 + i * 3,
      image: "https://source.unsplash.com/300x200/?juice",
    })),
    "Diet Food": Array.from({ length: 20 }, (_, i) => ({
      id: i + 1,
      name: `Healthy Meal ${i + 1}`,
      price: 80 + i * 6,
      image: "https://source.unsplash.com/300x200/?healthy-food",
    })),
  };

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <h1 className="text-4xl font-bold text-green-600 mb-6">
          Hospital Food Menu
        </h1>

        {/* Categories */}
        {!selectedCategory && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, index) => (
              <div
                key={index}
                onClick={() => setSelectedCategory(cat)}
                className="bg-white shadow-lg rounded-xl p-6 cursor-pointer hover:shadow-2xl hover:scale-105 transition"
              >
                <h2 className="text-2xl font-semibold text-center text-green-700">
                  {cat}
                </h2>
              </div>
            ))}
          </div>
        )}

        {/* Food Items */}
        {selectedCategory && (
          <>
            <button
              onClick={() => setSelectedCategory(null)}
              className="mb-6 bg-gray-300 px-4 py-2 rounded-lg"
            >
              ← Back to Categories
            </button>

            <h2 className="text-3xl font-semibold mb-6 text-green-700">
              {selectedCategory} Items
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {foodData[selectedCategory].map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-40 object-cover"
                  />

                  <div className="p-4">
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                    <p className="text-gray-600 mb-2">₹ {item.price}</p>

                    <button
                      onClick={() => addToCart(item)}
                      className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Cart */}
        <div className="fixed bottom-5 right-5 bg-green-600 text-white px-6 py-3 rounded-full shadow-xl">
          🛒 Cart: {cart.length}
        </div>

      </div>
    </div>
  );
};

export default FoodOrder;