// Structured logging for security-relevant events (failed logins, lockouts,
// admin actions). Writes JSON lines to stdout — Render (and most hosts)
// capture stdout automatically, so this is enough without a separate
// logging service. Never pass password/token/secret values in `data`.

const REDACT_KEYS = new Set(["password", "token", "totpCode", "totpSecret", "refreshToken", "accessToken"]);

function redact(data = {}) {
  const out = {};
  for (const [key, value] of Object.entries(data)) {
    out[key] = REDACT_KEYS.has(key) ? "[redacted]" : value;
  }
  return out;
}

export function logSecurityEvent(event, data = {}) {
  console.log(
    JSON.stringify({
      type: "security",
      event,
      time: new Date().toISOString(),
      ...redact(data),
    })
  );
}

export function logAdminAction(adminEmail, action, data = {}) {
  console.log(
    JSON.stringify({
      type: "admin_action",
      admin: adminEmail,
      action,
      time: new Date().toISOString(),
      ...redact(data),
    })
  );
}
