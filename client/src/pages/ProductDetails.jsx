import { useLocation } from "react-router-dom";

const ProductDetails = () => {
  const location = useLocation();
  const product = location.state;

  if (!product) return <div>No product found</div>;

  return (
    <div className="min-h-screen bg-gray-100 px-10 py-10">
      <div className="max-w-6xl mx-auto bg-white p-8 rounded-xl shadow">

        <div className="grid md:grid-cols-2 gap-10">

          <div>
            <img
              src={product.image}
              alt={product.name}
              className="w-80 mx-auto"
            />
          </div>

          <div>
            <h1 className="text-3xl font-bold mb-4">
              {product.name}
            </h1>

            <p className="text-2xl text-green-700 font-semibold mb-4">
              {product.price}
            </p>

            <button className="bg-green-600 text-white px-8 py-3 rounded-lg">
              Add To Cart
            </button>

            <p className="mt-6 text-gray-600">
              {product.description}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetails;