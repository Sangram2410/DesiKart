import express from "express";
import { getUserOrders, placeOrder, getAllOrders } from "../controllers/orderController.js";

const router = express.Router();

router.get("/:userId", getUserOrders); // Fetch user orders
router.post("/place", placeOrder); // Place new order
router.get("/", getAllOrders); // Admin: Get all orders

export default router;
