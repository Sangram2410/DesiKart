import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { FaShoppingCart } from "react-icons/fa";

const ProductCard = ({ product }) => {
    const { addToCart } = useContext(CartContext);

    return (
        <div className="bg-white shadow-lg rounded-lg p-4 hover:scale-105 transition">
            <img src={product.image} alt={product.name} className="w-full h-60 object-cover rounded-md" />
            <h3 className="text-xl font-semibold mt-2">{product.name}</h3>
            <p className="text-gray-600 text-lg font-medium">${product.price.toFixed(2)}</p>
            <button
                onClick={() => addToCart(product)}
                className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center justify-center w-full"
            >
                Add to Cart <FaShoppingCart className="ml-2" />
            </button>
        </div>
    );
};

export default ProductCard;
