import "dotenv/config";
import { createApp } from "./app.js";

const requiredEnv = [
  "DATABASE_URL",
  "JWT_SECRET",
  "STRIPE_SECRET_KEY",
  "STRIPE_WEBHOOK_SECRET",
  "FRONTEND_URL",
  "ALLOWED_ORIGINS",
  "TOTP_ENCRYPTION_KEY",
];
const missing = requiredEnv.filter((key) => !process.env[key]);
if (missing.length) {
  console.error(`Missing required environment variable(s): ${missing.join(", ")}`);
  console.error("Copy .env.example to .env and fill it in.");
  process.exit(1);
}

if (!/^[0-9a-f]{64}$/i.test(process.env.TOTP_ENCRYPTION_KEY)) {
  console.error("TOTP_ENCRYPTION_KEY must be a 64-character hex string (32 bytes). Generate one with:");
  console.error('  node -e "console.log(require(\'crypto\').randomBytes(32).toString(\'hex\'))"');
  process.exit(1);
}

const app = createApp();
const port = process.env.PORT || 4000;

app.listen(port, () => {
  console.log(`ARCA API listening on http://localhost:${port}`);
});
