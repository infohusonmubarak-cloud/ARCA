import express from "express";
import cors from "cors";
import helmet from "helmet";

import { webhooksRouter } from "./routes/webhooks.js";
import { contactRouter } from "./routes/contact.js";
import { volunteersRouter } from "./routes/volunteers.js";
import { newsletterRouter } from "./routes/newsletter.js";
import { donationsRouter } from "./routes/donations.js";
import { adminAuthRouter } from "./routes/adminAuth.js";
import { adminDataRouter } from "./routes/adminData.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";
import { generalApiLimiter } from "./middleware/rateLimit.js";

export function createApp() {
  const app = express();

  // Required for express-rate-limit (and req.ip in general) to see the
  // real client IP behind Render's reverse proxy, instead of rate-limiting
  // the proxy itself.
  app.set("trust proxy", 1);

  // helmet sets a battery of security headers by default — notably
  // X-Content-Type-Options (blocks MIME-sniffing) and a frame-ancestors
  // policy (blocks clickjacking). This is a pure JSON API with no HTML
  // pages of its own, so the default CSP is left as-is rather than tuned.
  app.use(helmet());

  // Stripe webhooks need the raw body for signature verification, so this
  // is mounted before the global express.json() parser below.
  app.use("/api/webhooks", webhooksRouter);

  const allowedOrigins = (process.env.ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin(origin, callback) {
        // Allow same-origin/non-browser requests (no Origin header) and
        // anything explicitly listed in ALLOWED_ORIGINS. Never falls back
        // to "*" — an unrecognized origin is rejected outright.
        if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
        callback(new Error("Not allowed by CORS"));
      },
    })
  );
  app.use(express.json({ limit: "100kb" }));
  app.use(generalApiLimiter);

  app.get("/api/health", (req, res) => res.json({ ok: true }));

  app.use("/api/contact", contactRouter);
  app.use("/api/volunteers", volunteersRouter);
  app.use("/api/newsletter", newsletterRouter);
  app.use("/api/donations", donationsRouter);
  app.use("/api/admin", adminAuthRouter);
  app.use("/api/admin", adminDataRouter);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
