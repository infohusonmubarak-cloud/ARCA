import { useState } from "react";
import { api } from "../lib/api";
import { useAdminQuery } from "./useAdminQuery";

export default function AdminNewsletter() {
  const { data, status, error } = useAdminQuery("/newsletter");
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    try {
      const blob = await api.adminGetBlob("/newsletter/export.csv");
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "arca-newsletter-subscribers.csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } finally {
      setExporting(false);
    }
  };

  if (status === "loading") return <p className="text-ink-soft/60">Loading subscribers…</p>;
  if (status === "error") return <p className="text-rose-700">{error}</p>;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="font-serif text-2xl font-semibold text-teal-950">
          Newsletter Subscribers ({data.subscribers.length})
        </h1>
        <button onClick={handleExport} disabled={exporting} className="btn-outline">
          {exporting ? "Exporting…" : "Export CSV"}
        </button>
      </div>
      <div className="rounded-2xl bg-white border border-teal-900/10 shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wider text-ink-soft/50 border-b border-teal-900/10">
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Subscribed</th>
            </tr>
          </thead>
          <tbody>
            {data.subscribers.length === 0 && (
              <tr>
                <td colSpan={2} className="px-6 py-6 text-ink-soft/50">
                  No subscribers yet.
                </td>
              </tr>
            )}
            {data.subscribers.map((s) => (
              <tr key={s.id} className="border-b border-teal-900/5 last:border-0">
                <td className="px-6 py-3 text-teal-950">{s.email}</td>
                <td className="px-6 py-3 text-ink-soft/60">{new Date(s.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
