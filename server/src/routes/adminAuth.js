import { Router } from "express";
import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma.js";
import { loginLimiter } from "../middleware/rateLimit.js";
import { requireAdmin } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import { adminLoginSchema, refreshSchema, totpEnableSchema } from "../lib/schemas.js";
import { signAccessToken, issueRefreshToken, rotateRefreshToken, revokeRefreshToken } from "../lib/tokens.js";
import { generateTotpSecret, totpKeyUri, verifyTotp } from "../lib/totp.js";
import { encryptSecret, decryptSecret } from "../lib/crypto.js";
import { logSecurityEvent, logAdminAction } from "../lib/logger.js";

export const adminAuthRouter = Router();

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 15 * 60 * 1000;

async function registerFailedAttempt(admin) {
  const failedAttempts = admin.failedAttempts + 1;
  const lockedUntil = failedAttempts >= MAX_FAILED_ATTEMPTS ? new Date(Date.now() + LOCKOUT_MS) : null;
  await prisma.adminUser.update({
    where: { id: admin.id },
    data: { failedAttempts, lockedUntil },
  });
  return lockedUntil;
}

adminAuthRouter.post("/login", loginLimiter, validateBody(adminLoginSchema), async (req, res, next) => {
  try {
    const { email, password, totpCode } = req.body;
    const ip = req.ip;

    const admin = await prisma.adminUser.findUnique({ where: { email: email.toLowerCase() } });
    if (!admin) {
      logSecurityEvent("login_failed", { email, ip, reason: "no_such_user" });
      return res.status(401).json({ error: "Invalid email or password." });
    }

    if (admin.lockedUntil && admin.lockedUntil > new Date()) {
      logSecurityEvent("login_blocked_locked", { email, ip });
      return res.status(423).json({ error: "Account temporarily locked after repeated failed attempts. Try again later." });
    }

    const passwordOk = await bcrypt.compare(password, admin.passwordHash);
    if (!passwordOk) {
      await registerFailedAttempt(admin);
      logSecurityEvent("login_failed", { email, ip, reason: "bad_password" });
      return res.status(401).json({ error: "Invalid email or password." });
    }

    if (admin.totpEnabled) {
      if (!totpCode) {
        // Password is correct but 2FA isn't — don't reset the failure
        // counter yet and don't issue tokens; the client re-submits with
        // totpCode filled in.
        return res.json({ requiresTotp: true });
      }
      const secret = decryptSecret(admin.totpSecretEnc);
      if (!(await verifyTotp(totpCode, secret))) {
        await registerFailedAttempt(admin);
        logSecurityEvent("login_failed", { email, ip, reason: "bad_totp" });
        return res.status(401).json({ error: "Invalid authentication code." });
      }
    }

    await prisma.adminUser.update({
      where: { id: admin.id },
      data: { failedAttempts: 0, lockedUntil: null, lastLoginAt: new Date() },
    });

    const accessToken = signAccessToken(admin);
    const refreshToken = await issueRefreshToken(admin.id);

    logSecurityEvent("login_success", { email, ip });
    res.json({ accessToken, refreshToken, admin: { id: admin.id, email: admin.email, role: admin.role } });
  } catch (err) {
    next(err);
  }
});

adminAuthRouter.post("/refresh", validateBody(refreshSchema), async (req, res, next) => {
  try {
    const result = await rotateRefreshToken(req.body.refreshToken);
    if (!result) {
      logSecurityEvent("refresh_failed", { ip: req.ip });
      return res.status(401).json({ error: "Invalid or expired session. Please log in again." });
    }
    const accessToken = signAccessToken(result.admin);
    res.json({ accessToken, refreshToken: result.refreshToken });
  } catch (err) {
    next(err);
  }
});

adminAuthRouter.post("/logout", async (req, res, next) => {
  try {
    if (req.body?.refreshToken) {
      await revokeRefreshToken(req.body.refreshToken);
    }
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

adminAuthRouter.get("/me", requireAdmin, async (req, res, next) => {
  try {
    const admin = await prisma.adminUser.findUnique({
      where: { id: req.admin.sub },
      select: { id: true, email: true, role: true, totpEnabled: true, lastLoginAt: true },
    });
    if (!admin) return res.status(401).json({ error: "Account no longer exists." });
    res.json({ admin });
  } catch (err) {
    next(err);
  }
});

// --- Two-factor auth (TOTP) setup, gated behind an existing valid session ---

adminAuthRouter.post("/totp/setup", requireAdmin, async (req, res, next) => {
  try {
    const secret = generateTotpSecret();
    await prisma.adminUser.update({
      where: { id: req.admin.sub },
      data: { totpSecretEnc: encryptSecret(secret) },
    });
    res.json({ secret, otpauthUri: totpKeyUri(secret, req.admin.email) });
  } catch (err) {
    next(err);
  }
});

adminAuthRouter.post("/totp/enable", requireAdmin, validateBody(totpEnableSchema), async (req, res, next) => {
  try {
    const admin = await prisma.adminUser.findUnique({ where: { id: req.admin.sub } });
    if (!admin?.totpSecretEnc || !(await verifyTotp(req.body.token, decryptSecret(admin.totpSecretEnc)))) {
      return res.status(400).json({ error: "Invalid code. Check your authenticator app and try again." });
    }
    await prisma.adminUser.update({ where: { id: admin.id }, data: { totpEnabled: true } });
    logAdminAction(admin.email, "2fa_enabled");
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

adminAuthRouter.post("/totp/disable", requireAdmin, validateBody(totpEnableSchema), async (req, res, next) => {
  try {
    const admin = await prisma.adminUser.findUnique({ where: { id: req.admin.sub } });
    if (!admin?.totpEnabled || !(await verifyTotp(req.body.token, decryptSecret(admin.totpSecretEnc)))) {
      return res.status(400).json({ error: "Invalid code." });
    }
    await prisma.adminUser.update({
      where: { id: admin.id },
      data: { totpEnabled: false, totpSecretEnc: null },
    });
    logAdminAction(admin.email, "2fa_disabled");
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});
