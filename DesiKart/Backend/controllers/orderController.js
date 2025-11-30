import Order from "../models/Order.js";

// 📌 Fetch Orders for a User
export const getUserOrders = async (req, res) => {
  try {
    const { userId } = req.params;
    const orders = await Order.find({ userId });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders", error });
  }
};

// 📌 Place an Order
export const placeOrder = async (req, res) => {
  const { userId, cartItems, totalAmount } = req.body;

  try {
    const newOrder = new Order({ userId, cartItems, totalAmount });
    await newOrder.save();
    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ message: "Error placing order", error });
  }
};

// 📌 Admin: Get All Orders
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("userId", "email");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching all orders", error });
  }
};
