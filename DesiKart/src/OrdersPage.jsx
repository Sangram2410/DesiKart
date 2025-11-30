import React, { useEffect, useState } from "react";
import axios from "axios";

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (userId) {
      axios.get(`http://localhost:6000/api/orders/${userId}`)
        .then((res) => setOrders(res.data))
        .catch((error) => console.error("Error fetching orders:", error));
    }
  }, [userId]);

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-6 text-center">Your Orders</h1>

      {orders.length === 0 ? (
        <p className="text-center text-gray-500">No orders found.</p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order._id} className="bg-white p-6 shadow-lg rounded-md">
              <h2 className="text-xl font-semibold">Order Total: ${order.totalAmount.toFixed(2)}</h2>
              <p className="text-gray-600">Status: {order.status}</p>
              <p className="text-gray-500">Placed on: {new Date(order.createdAt).toLocaleDateString()}</p>

              <div className="mt-4">
                {order.cartItems.map((item) => (
                  <div key={item.productId} className="flex items-center space-x-4">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-md" />
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-gray-600">Quantity: {item.quantity}</p>
                      <p className="text-gray-600">Price: ${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
