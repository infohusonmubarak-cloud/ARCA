import { generateSecret, generateURI, verify } from "otplib";

// otplib v13's default crypto plugin hashes asynchronously, so generate/
// verify are both async — every caller of verifyTotp must await it.

export function generateTotpSecret() {
  return generateSecret();
}

export function totpKeyUri(secret, email) {
  return generateURI({ issuer: "ARCA Admin", label: email, secret });
}

export async function verifyTotp(token, secret) {
  if (!token || !secret) return false;
  try {
    // epochTolerance: 30 allows one 30s step of clock drift either way.
    const result = await verify({ secret, token: String(token).trim(), epochTolerance: 30 });
    return result.valid;
  } catch {
    return false;
  }
}
