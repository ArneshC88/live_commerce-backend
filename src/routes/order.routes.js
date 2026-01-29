import express from "express";
import prisma from "../prismaClient.js";
import auth from "../middleware/auth.js";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET);
const router = express.Router();

router.post("/checkout", auth, async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [{
      price_data: {
        currency: "inr",
        product_data: { name: "Live Product" },
        unit_amount: req.body.amount * 100
      },
      quantity: 1
    }],
    mode: "payment",
    success_url: "http://localhost:3000/success",
    cancel_url: "http://localhost:3000/cancel"
  });

  res.json({ url: session.url });
});

export default router;
