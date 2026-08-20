// Honeypot: a hidden form field real users never fill in. Bots that
// blindly fill every field trip it. Field validation itself now lives in
// zod schemas (see schemas.js) — this is spam-detection, not input
// validation, so it stays separate.
export function honeypotTripped(body) {
  return Boolean(body?._gotcha || body?.website || body?.company);
}
