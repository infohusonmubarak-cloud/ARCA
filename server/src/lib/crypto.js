import crypto from "node:crypto";

// AES-256-GCM encryption for small secrets we must store but never want to
// leak in plaintext even from a raw DB dump — currently just TOTP secrets.
// TOTP_ENCRYPTION_KEY must be 32 bytes, hex-encoded (64 hex chars). Generate
// with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

function getKey() {
  const hex = process.env.TOTP_ENCRYPTION_KEY;
  if (!hex || hex.length !== 64) {
    throw new Error("TOTP_ENCRYPTION_KEY must be set to a 64-character hex string (32 bytes).");
  }
  return Buffer.from(hex, "hex");
}

export function encryptSecret(plaintext) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", getKey(), iv);
  const ciphertext = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return Buffer.concat([iv, authTag, ciphertext]).toString("base64");
}

export function decryptSecret(encoded) {
  const raw = Buffer.from(encoded, "base64");
  const iv = raw.subarray(0, 12);
  const authTag = raw.subarray(12, 28);
  const ciphertext = raw.subarray(28);
  const decipher = crypto.createDecipheriv("aes-256-gcm", getKey(), iv);
  decipher.setAuthTag(authTag);
  return Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString("utf8");
}
