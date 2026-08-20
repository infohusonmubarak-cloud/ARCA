import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { stripe } from "../lib/stripe.js";
import { honeypotTripped } from "../lib/validate.js";
import { validateBody } from "../middleware/validate.js";
import { donationCheckoutSchema } from "../lib/schemas.js";
import { publicFormLimiter } from "../middleware/rateLimit.js";

export const donationsRouter = Router();

donationsRouter.post("/checkout", publicFormLimiter, validateBody(donationCheckoutSchema), async (req, res, next) => {
  try {
    if (honeypotTripped(req.body)) {
      return res.status(400).json({ error: "Request rejected." });
    }

    const { amountCents, frequency, donorName, donorEmail } = req.body;
    const isRecurring = frequency === "MONTHLY";
    const frontendUrl = process.env.FRONTEND_URL;

    const session = await stripe.checkout.sessions.create({
      mode: isRecurring ? "subscription" : "payment",
      customer_email: donorEmail,
      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: amountCents,
            product_data: { name: "Donation to ARCA — Arakan Rohingya Cultural Association" },
            ...(isRecurring ? { recurring: { interval: "month" } } : {}),
          },
          quantity: 1,
        },
      ],
      metadata: { donorName, donorEmail, frequency },
      // Clean paths (no /#/ hash prefix) — the frontend now uses
      // BrowserRouter, not HashRouter, so it relies on the host serving
      // index.html for any path (see vercel.json's SPA rewrite).
      success_url: `${frontendUrl}/donate/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${frontendUrl}/donate`,
    });

    await prisma.donation.create({
      data: {
        amountCents,
        frequency,
        donorName,
        donorEmail,
        status: "PENDING",
        stripeCheckoutId: session.id,
      },
    });

    res.json({ url: session.url });
  } catch (err) {
    next(err);
  }
});

// Public, minimal status lookup for the post-checkout success page.
// Intentionally does not require auth (donor doesn't have an account),
// and only returns non-sensitive fields. Rate-limited like the other
// public endpoints since session IDs, while unguessable, shouldn't be
// brute-forceable at unlimited speed either.
donationsRouter.get("/session/:sessionId", publicFormLimiter, async (req, res, next) => {
  try {
    const donation = await prisma.donation.findUnique({
      where: { stripeCheckoutId: req.params.sessionId },
      select: { amountCents: true, currency: true, frequency: true, status: true, donorName: true },
    });
    if (!donation) return res.status(404).json({ error: "Donation not found." });
    res.json({ donation });
  } catch (err) {
    next(err);
  }
});
