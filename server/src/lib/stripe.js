import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY is not set. Copy .env.example to .env and fill it in.");
}

// Test mode key (sk_test_...) for now — swap for a live key (sk_live_...)
// in the hosting platform's environment variables when ARCA is ready to
// accept real payments. Never commit a live key to the repo.
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-12-18.acacia",
});
