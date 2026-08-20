import { Router } from "express";
import express from "express";
import { prisma } from "../lib/prisma.js";
import { stripe } from "../lib/stripe.js";

export const webhooksRouter = Router();

// Stripe requires the raw, unparsed request body to verify the signature,
// so this route uses express.raw() instead of the app-wide express.json().
// It must be mounted BEFORE the global json() middleware in app.js.
webhooksRouter.post("/stripe", express.raw({ type: "application/json" }), async (req, res) => {
  const signature = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error("Stripe webhook signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        await prisma.donation.updateMany({
          where: { stripeCheckoutId: session.id },
          data: {
            status: "PAID",
            stripePaymentIntentId: session.payment_intent ?? null,
            stripeSubscriptionId: session.subscription ?? null,
            stripeCustomerId: session.customer ?? null,
          },
        });
        break;
      }

      case "checkout.session.async_payment_failed": {
        const session = event.data.object;
        await prisma.donation.updateMany({
          where: { stripeCheckoutId: session.id },
          data: { status: "FAILED" },
        });
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object;
        await prisma.donation.updateMany({
          where: { stripeSubscriptionId: subscription.id },
          data: { status: "CANCELED" },
        });
        break;
      }

      case "charge.refunded": {
        const charge = event.data.object;
        if (charge.payment_intent) {
          await prisma.donation.updateMany({
            where: { stripePaymentIntentId: charge.payment_intent },
            data: { status: "REFUNDED" },
          });
        }
        break;
      }

      default:
        // Unhandled event types are fine to ignore.
        break;
    }

    res.json({ received: true });
  } catch (err) {
    console.error("Error handling Stripe webhook:", err);
    res.status(500).json({ error: "Webhook handler failed." });
  }
});
