import { useState } from "react";
import { api } from "../lib/api";
import { useAdminQuery } from "./useAdminQuery";

export default function AdminVolunteers() {
  const { data, status, error, reload } = useAdminQuery("/volunteers");
  const [updatingId, setUpdatingId] = useState(null);

  const toggleContacted = async (volunteer) => {
    setUpdatingId(volunteer.id);
    try {
      await api.adminPatch(`/volunteers/${volunteer.id}`, { contacted: !volunteer.contacted });
      await reload();
    } finally {
      setUpdatingId(null);
    }
  };

  if (status === "loading") return <p className="text-ink-soft/60">Loading volunteers…</p>;
  if (status === "error") return <p className="text-rose-700">{error}</p>;

  return (
    <div>
      <h1 className="font-serif text-2xl font-semibold text-teal-950 mb-6">
        Volunteer Sign-ups ({data.volunteers.length})
      </h1>
      <div className="rounded-2xl bg-white border border-teal-900/10 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-ink-soft/50 border-b border-teal-900/10">
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Contact</th>
                <th className="px-6 py-3">Interest</th>
                <th className="px-6 py-3">Message</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {data.volunteers.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-6 text-ink-soft/50">
                    No volunteer sign-ups yet.
                  </td>
                </tr>
              )}
              {data.volunteers.map((v) => (
                <tr key={v.id} className="border-b border-teal-900/5 last:border-0 align-top">
                  <td className="px-6 py-3 font-medium text-teal-950">{v.name}</td>
                  <td className="px-6 py-3 text-ink-soft/70">
                    <p>{v.email}</p>
                    {v.phone && <p className="text-xs text-ink-soft/50">{v.phone}</p>}
                  </td>
                  <td className="px-6 py-3 text-ink-soft/70">{v.interestArea}</td>
                  <td className="px-6 py-3 text-ink-soft/70 max-w-xs">{v.message || "—"}</td>
                  <td className="px-6 py-3 text-ink-soft/60">{new Date(v.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-3">
                    <button
                      onClick={() => toggleContacted(v)}
                      disabled={updatingId === v.id}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                        v.contacted
                          ? "bg-teal-100 text-teal-800"
                          : "bg-saffron-100 text-saffron-800 hover:bg-saffron-200"
                      }`}
                    >
                      {v.contacted ? "Contacted" : "Mark contacted"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
