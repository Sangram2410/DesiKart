import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import CartContext from "./context/CartContext.jsx";

const products = [
  { id: 1, name: "Casual T-Shirt", price: 19.99, image: "https://source.unsplash.com/400x400/?tshirt" },
  { id: 2, name: "Denim Jeans", price: 39.99, image: "https://source.unsplash.com/400x400/?jeans" },
  { id: 3, name: "Running Shoes", price: 59.99, image: "https://source.unsplash.com/400x400/?shoes" },
];

const ProductPage = () => {
  const { cart, addToCart } = useContext(CartContext);

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Shop Our Products</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => {
            const isInCart = cart.some((item) => item.id === product.id);

            return (
              <div key={product.id} className="bg-white shadow-lg rounded-lg p-4 hover:scale-105 transition">
                <img src={product.image} alt={product.name} className="w-full h-64 object-cover rounded-md" />
                <h3 className="text-lg font-semibold text-gray-900 mt-4">{product.name}</h3>
                <p className="text-gray-600 text-lg font-medium">${product.price.toFixed(2)}</p>

                {isInCart ? (
                  <Link
                    to="/cart"
                    className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg w-full hover:bg-green-700 flex items-center justify-center"
                  >
                    Go to Cart <FaShoppingCart className="ml-2" />
                  </Link>
                ) : (
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent multiple triggers
                      addToCart(product);
                    }}
                    className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg w-full hover:bg-blue-700 flex items-center justify-center"
                  >
                    Add to Cart <FaShoppingCart className="ml-2" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
