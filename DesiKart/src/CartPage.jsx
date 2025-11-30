import React, { useContext } from "react";
import CartContext from "./context/CartContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe("pk_test_51QyDc8DFo3phQO9qBSgGdfZyMKM56PaEo1twDHwhf03nUzD3Snx2Bo5ucW2dzepmdzSI2PDP7HIwnXuRu0SJYfJk00FYg3KK0H");

const CartPage = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);

  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const userId = localStorage.getItem("userId"); // Get logged-in user's ID

  const handleCheckout = async () => {
    if (!userId) {
      alert("Please log in to proceed with payment.");
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const stripe = await stripePromise;

    try {
      // Create Stripe Checkout Session
      const response = await axios.post("http://localhost:6000/api/payments/create-checkout-session", {
        userId,
        cartItems: cart,
        totalAmount: totalPrice,
      });

      const { sessionId } = response.data;
      
      // Redirect to Stripe Checkout Page
      const result = await stripe.redirectToCheckout({ sessionId });

      if (result.error) {
        console.error("Stripe Checkout Error:", result.error.message);
      }
    } catch (error) {
      console.error("Error processing payment:", error);
      alert("Payment failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Your Cart</h1>

        {cart.length === 0 ? (
          <p className="text-center text-gray-600">Your cart is empty.</p>
        ) : (
          <div className="bg-white p-6 rounded-lg shadow-md">
            {cart.map((item, index) => (
              <div key={`${item.id}-${index}`} className="flex items-center justify-between border-b py-4">
                <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                <div className="flex-1 ml-4">
                  <h2 className="text-lg font-semibold">{item.name}</h2>
                  <p className="text-gray-600">₹{item.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
                  >
                    -
                  </button>
                  <span className="mx-4">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="ml-4 px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="mt-6 flex justify-between text-xl font-semibold">
              <span>Total Price:</span>
              <span>₹{totalPrice.toFixed(2)}</span>
            </div>

            <button
              onClick={handleCheckout}
              className="mt-4 px-4 py-2 bg-blue-600 text-white w-full rounded-lg hover:bg-blue-700 transition"
            >
              Proceed to Payment
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
