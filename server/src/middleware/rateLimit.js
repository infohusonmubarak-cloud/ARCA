import rateLimit from "express-rate-limit";

// Broad safety net across every /api route — well above real usage, just
// there to blunt scripted floods before they reach anything more specific.
export const generalApiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests. Please try again later." },
});

// Applied to public write endpoints (contact, volunteer, newsletter, donations)
// to slow down scripted abuse without needing a CAPTCHA.
export const publicFormLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests. Please try again later." },
});

// First line of defense on login (IP-based, resets on its own). The
// second, account-based line of defense is the failedAttempts/lockedUntil
// lockout in adminAuth.js, which survives across IPs and doesn't reset on
// a timer alone.
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many login attempts. Please try again later." },
});
