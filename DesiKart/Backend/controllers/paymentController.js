import Stripe from "stripe";
import dotenv from "dotenv";
import Order from "../models/Order.js"; // Import the Order model

dotenv.config();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createCheckoutSession = async (req, res) => {
  try {
    const { userId, cartItems, totalAmount } = req.body;

    const lineItems = cartItems.map((item) => ({
      price_data: {
        currency: "inr",
        product_data: {
          name: item.name,
          images: [item.image],
        },
        unit_amount: item.price * 100, // Convert INR to paisa
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `http://localhost:6000/api/payments/success?session_id={CHECKOUT_SESSION_ID}&userId=${userId}`,
      cancel_url: "http://localhost:5173/cart",
    });

    res.json({ sessionId: session.id });
  } catch (error) {
    console.error("Error creating Stripe session:", error);
    res.status(500).json({ error: "Failed to create checkout session" });
  }
};

// After successful payment, store the order in DB
export const paymentSuccess = async (req, res) => {
  try {
    const { session_id, userId } = req.query;

    // Get session details from Stripe
    const session = await stripe.checkout.sessions.retrieve(session_id);
    if (!session || session.payment_status !== "paid") {
      return res.status(400).json({ error: "Payment not completed" });
    }

    // Store order in DB
    const newOrder = new Order({
      userId,
      cartItems: session.metadata.cartItems,
      totalAmount: session.amount_total / 100,
      status: "Paid",
    });

    await newOrder.save();

    res.redirect("http://localhost:5173/orders"); // Redirect to orders page
  } catch (error) {
    console.error("Payment success error:", error);
    res.status(500).json({ error: "Failed to process payment" });
  }
};
