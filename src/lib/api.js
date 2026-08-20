import { getAccessToken, getRefreshToken, setSession, clearSession } from "../admin/adminAuth";

// Base URL of the backend API. Set VITE_API_URL in a .env file for local
// dev (e.g. http://localhost:4000) and as a build-time env var wherever
// the frontend is deployed (GitHub Pages build step) pointing at the
// deployed backend (Render/Railway/Fly.io).
const API_URL = import.meta.env.VITE_API_URL;

async function parseBody(res) {
  try {
    return await res.json();
  } catch {
    return null; // no JSON body (e.g. CSV download or empty response)
  }
}

async function request(path, options = {}) {
  if (!API_URL) {
    throw new Error(
      "VITE_API_URL is not set. Copy .env.example to .env and point it at the backend API."
    );
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  const body = await parseBody(res);

  if (!res.ok) {
    const err = new Error(body?.error || `Request failed with status ${res.status}`);
    err.status = res.status;
    err.body = body;
    throw err;
  }
  return body;
}

let refreshInFlight = null;

// Access tokens are short-lived (15 min) by design, so any admin API call
// can 401 mid-session just from the clock running out — this transparently
// refreshes once and retries, so the admin isn't kicked to the login screen
// every 15 minutes. A second 401 (refresh itself failed/expired) really
// does mean the session is over.
async function refreshAccessToken() {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return false;

  if (!refreshInFlight) {
    refreshInFlight = request("/api/admin/refresh", {
      method: "POST",
      body: JSON.stringify({ refreshToken }),
    })
      .then((data) => {
        setSession({ accessToken: data.accessToken, refreshToken: data.refreshToken });
        return true;
      })
      .catch(() => false)
      .finally(() => {
        refreshInFlight = null;
      });
  }
  return refreshInFlight;
}

async function adminRequest(path, options = {}) {
  const withAuth = (token) => ({
    ...options,
    headers: { ...options.headers, Authorization: `Bearer ${token}` },
  });

  try {
    return await request(`/api/admin${path}`, withAuth(getAccessToken()));
  } catch (err) {
    if (err.status !== 401) throw err;
    const refreshed = await refreshAccessToken();
    if (!refreshed) {
      clearSession();
      window.location.href = "/#/admin/login";
      throw err;
    }
    return request(`/api/admin${path}`, withAuth(getAccessToken()));
  }
}

export const api = {
  submitContact: (data) => request("/api/contact", { method: "POST", body: JSON.stringify(data) }),
  submitVolunteer: (data) => request("/api/volunteers", { method: "POST", body: JSON.stringify(data) }),
  subscribeNewsletter: (email, website = "") =>
    request("/api/newsletter", { method: "POST", body: JSON.stringify({ email, website }) }),
  createDonationCheckout: (data) =>
    request("/api/donations/checkout", { method: "POST", body: JSON.stringify(data) }),
  getDonationBySession: (sessionId) => request(`/api/donations/session/${sessionId}`),

  adminLogin: (email, password, totpCode) =>
    request("/api/admin/login", { method: "POST", body: JSON.stringify({ email, password, totpCode }) }),
  adminLogout: (refreshToken) =>
    request("/api/admin/logout", { method: "POST", body: JSON.stringify({ refreshToken }) }).catch(() => {}),

  adminGet: (path) => adminRequest(path),
  adminPatch: (path, data) => adminRequest(path, { method: "PATCH", body: JSON.stringify(data) }),
  adminPost: (path, data) => adminRequest(path, { method: "POST", body: JSON.stringify(data) }),
  // For non-JSON responses (e.g. CSV export) — returns a Blob instead of parsed JSON.
  adminGetBlob: async (path) => {
    const res = await fetch(`${API_URL}/api/admin${path}`, {
      headers: { Authorization: `Bearer ${getAccessToken()}` },
    });
    if (!res.ok) {
      const err = new Error(`Request failed with status ${res.status}`);
      err.status = res.status;
      throw err;
    }
    return res.blob();
  },
};

export { API_URL };
