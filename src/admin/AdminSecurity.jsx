import { useState } from "react";
import { api } from "../lib/api";
import { useAdminQuery } from "./useAdminQuery";

export default function AdminSecurity() {
  const { data, status, error, reload } = useAdminQuery("/me");
  const [setupInfo, setSetupInfo] = useState(null); // { secret, otpauthUri }
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState("");

  const startSetup = async () => {
    setActionError("");
    setBusy(true);
    try {
      const info = await api.adminPost("/totp/setup", {});
      setSetupInfo(info);
    } catch (err) {
      setActionError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const confirmEnable = async (e) => {
    e.preventDefault();
    setActionError("");
    setBusy(true);
    try {
      await api.adminPost("/totp/enable", { token: code });
      setSetupInfo(null);
      setCode("");
      await reload();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const disable = async (e) => {
    e.preventDefault();
    setActionError("");
    setBusy(true);
    try {
      await api.adminPost("/totp/disable", { token: code });
      setCode("");
      await reload();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (status === "loading") return <p className="text-ink-soft/60">Loading…</p>;
  if (status === "error") return <p className="text-rose-700">{error}</p>;

  const admin = data.admin;

  return (
    <div className="max-w-xl">
      <h1 className="font-serif text-2xl font-semibold text-teal-950 mb-2">Security</h1>
      <p className="text-sm text-ink-soft/60 mb-8">Signed in as {admin.email}</p>

      <div className="rounded-2xl bg-white border border-teal-900/10 shadow-card p-7">
        <h2 className="font-serif text-lg font-semibold text-teal-950 mb-1">Two-Factor Authentication</h2>
        <p className="text-sm text-ink-soft/70 mb-5">
          Adds a second step to admin login using an authenticator app (Google Authenticator, Authy,
          etc.) — strongly recommended, since this login is the highest-value target on the site.
        </p>

        {admin.totpEnabled ? (
          <>
            <p className="text-sm font-semibold text-teal-700 mb-4">2FA is currently enabled.</p>
            <form onSubmit={disable} className="space-y-3">
              <label className="block text-sm font-medium text-teal-950" htmlFor="disable-code">
                Enter your current 6-digit code to disable
              </label>
              <input
                id="disable-code"
                inputMode="numeric"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                className="w-40 rounded-xl border border-teal-900/15 px-4 py-2.5 text-center tracking-[0.3em] outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              />
              <div>
                <button type="submit" disabled={busy || code.length !== 6} className="btn-outline">
                  Disable 2FA
                </button>
              </div>
            </form>
          </>
        ) : setupInfo ? (
          <form onSubmit={confirmEnable} className="space-y-4">
            <p className="text-sm text-ink-soft/70">
              Add this key to your authenticator app (manual entry — no QR scan needed):
            </p>
            <code className="block break-all rounded-lg bg-sand-100 px-3 py-2 text-xs text-teal-900">
              {setupInfo.secret}
            </code>
            <p className="text-xs text-ink-soft/50">
              Or use this setup link if your app supports it:{" "}
              <span className="break-all">{setupInfo.otpauthUri}</span>
            </p>
            <label className="block text-sm font-medium text-teal-950" htmlFor="enable-code">
              Enter the 6-digit code it generates to confirm
            </label>
            <input
              id="enable-code"
              inputMode="numeric"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
              className="w-40 rounded-xl border border-teal-900/15 px-4 py-2.5 text-center tracking-[0.3em] outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            />
            <div>
              <button type="submit" disabled={busy || code.length !== 6} className="btn-primary">
                Confirm & Enable
              </button>
            </div>
          </form>
        ) : (
          <>
            <p className="text-sm text-terracotta-700 font-semibold mb-4">2FA is currently disabled.</p>
            <button onClick={startSetup} disabled={busy} className="btn-primary">
              Set Up 2FA
            </button>
          </>
        )}

        {actionError && <p className="text-sm text-rose-700 mt-4">{actionError}</p>}
      </div>
    </div>
  );
}
