import express from "express";
import { createCheckoutSession, paymentSuccess } from "../controllers/paymentController.js";

const router = express.Router();

router.post("/create-checkout-session", createCheckoutSession);
router.get("/success", paymentSuccess);

export default router;
