import { createContext, useState, useEffect } from "react";
import axios from "axios";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const userId = localStorage.getItem("userId"); // Get user ID from localStorage

  // Fetch Cart from Database on Mount
  useEffect(() => {
    if (userId) fetchCart();
  }, [userId]);

  const fetchCart = async () => {
    try {
      const response = await axios.get(`http://localhost:6000/api/cart/${userId}`);
      setCart(response.data.cartItems);
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  const addToCart = async (product) => {
    let userId = localStorage.getItem("userId"); // Fetch userId before redirecting
  
    if (!userId) {
      alert("Please log in to add items to the cart.");
      window.location.href = "/login";
      return;
    }
  
    try {
      await axios.post("http://localhost:6000/api/cart/add", { userId, product });
      fetchCart(); // Refresh cart
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };
  

  const removeFromCart = async (productId) => {
    try {
      await axios.delete("http://localhost:6000/api/cart/remove", {
        data: { userId, productId },
      });
      fetchCart();
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  const updateQuantity = async (productId, quantity) => {
    try {
      await axios.patch("http://localhost:6000/api/cart/update", { userId, productId, quantity });
      fetchCart();
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  const clearCart = async () => {
    try {
      await axios.delete(`http://localhost:6000/api/cart/clear/${userId}`);
      setCart([]); // Clear cart state
    } catch (error) {
      console.error("Error clearing cart:", error);
    }
  };

  const placeOrder = async () => {
    if (!userId || cart.length === 0) return;

    const totalAmount = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    try {
      await axios.post("http://localhost:6000/api/orders/place", {
        userId,
        cartItems: cart,
        totalAmount,
      });

      clearCart(); // Clear cart after order
      window.location.href = "/orders"; // Redirect to orders page
    } catch (error) {
      console.error("Error placing order:", error);
    }
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, placeOrder }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;
