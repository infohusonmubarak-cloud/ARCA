import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/api";
import { setSession } from "./adminAuth";
import { Sunburst } from "../components/Motif";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [totpCode, setTotpCode] = useState("");
  const [needsTotp, setNeedsTotp] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | loading | error
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const result = await api.adminLogin(email, password, needsTotp ? totpCode : undefined);
      if (result.requiresTotp) {
        setNeedsTotp(true);
        setStatus("idle");
        return;
      }
      setSession(result);
      navigate("/admin", { replace: true });
    } catch (err) {
      setStatus("error");
      setError(err.message || "Login failed.");
    }
  };

  return (
    <div className="min-h-screen bg-teal-950 flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-2.5 justify-center mb-8">
          <Sunburst className="w-8 h-8 text-saffron-400" />
          <span className="font-serif text-xl font-semibold text-white">ARCA Admin</span>
        </div>
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-7 shadow-soft space-y-5">
          {!needsTotp ? (
            <>
              <div>
                <label className="block text-sm font-medium text-teal-950 mb-1.5" htmlFor="admin-email">
                  Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-teal-900/15 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-teal-950 mb-1.5" htmlFor="admin-password">
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-teal-900/15 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                />
              </div>
            </>
          ) : (
            <div>
              <label className="block text-sm font-medium text-teal-950 mb-1.5" htmlFor="admin-totp">
                Authenticator code
              </label>
              <p className="text-xs text-ink-soft/60 mb-2">
                Enter the 6-digit code from your authenticator app.
              </p>
              <input
                id="admin-totp"
                inputMode="numeric"
                autoFocus
                required
                maxLength={6}
                value={totpCode}
                onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ""))}
                className="w-full rounded-xl border border-teal-900/15 px-4 py-3 text-center text-lg tracking-[0.4em] outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              />
            </div>
          )}
          <button type="submit" disabled={status === "loading"} className="btn-primary w-full">
            {status === "loading" ? "Signing in…" : needsTotp ? "Verify" : "Sign In"}
          </button>
          {status === "error" && <p className="text-sm text-rose-700 text-center">{error}</p>}
        </form>
      </div>
    </div>
  );
}
