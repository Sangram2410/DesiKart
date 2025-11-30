import express from "express";
import {
  getCart,
  addToCart,
  removeFromCart,
  updateCartItemQuantity,
  clearCart,
} from "../controllers/cartController.js";

const router = express.Router();

router.get("/:userId", getCart);  // Get cart by user
router.post("/add", addToCart);   // Add product
router.delete("/remove", removeFromCart);  // Remove product
router.patch("/update", updateCartItemQuantity);  // Update quantity
router.delete("/clear/:userId", clearCart);  // Clear cart

export default router;
