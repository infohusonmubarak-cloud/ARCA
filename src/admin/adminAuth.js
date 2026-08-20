const ACCESS_TOKEN_KEY = "arca_admin_access_token";
const REFRESH_TOKEN_KEY = "arca_admin_refresh_token";
const ADMIN_KEY = "arca_admin_user";

// Note on storage: the access token is short-lived (15 min) and the
// refresh token is rotated on every use (old one revoked server-side), so
// localStorage exposure here is bounded — an XSS bug could ride an active
// session but not mint new ones past the next rotation. httpOnly cookies
// would be stronger, but the frontend (GitHub Pages) and backend (Render)
// are on different domains, and cross-site cookies need SameSite=None
// which browsers only honor over HTTPS — that breaks local dev entirely
// and adds real fragility for a small nonprofit team to maintain. This is
// the documented tradeoff, not an oversight.

export function getAccessToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function getAdmin() {
  try {
    return JSON.parse(localStorage.getItem(ADMIN_KEY) || "null");
  } catch {
    return null;
  }
}

export function setSession({ accessToken, refreshToken, admin }) {
  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  if (refreshToken) localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  if (admin) localStorage.setItem(ADMIN_KEY, JSON.stringify(admin));
}

export function clearSession() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(ADMIN_KEY);
}
