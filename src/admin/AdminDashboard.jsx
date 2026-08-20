import { useAdminQuery } from "./useAdminQuery";

function formatCents(cents) {
  return `$${(cents / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-2xl bg-white border border-teal-900/10 p-6 shadow-card">
      <p className="text-xs uppercase tracking-wider text-ink-soft/60 mb-2">{label}</p>
      <p className="font-serif text-3xl font-semibold text-teal-950">{value}</p>
    </div>
  );
}

export default function AdminDashboard() {
  const { data, status, error } = useAdminQuery("/dashboard");

  if (status === "loading") return <p className="text-ink-soft/60">Loading dashboard…</p>;
  if (status === "error") return <p className="text-rose-700">{error}</p>;

  const maxMonthly = Math.max(1, ...data.monthlyTotals.map((m) => m.totalCents));

  return (
    <div>
      <h1 className="font-serif text-2xl font-semibold text-teal-950 mb-6">Dashboard</h1>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-10">
        <StatCard label="Total Raised" value={formatCents(data.totalDonationCents)} />
        <StatCard label="Paid Donations" value={data.totalDonationCount} />
        <StatCard label="Volunteers" value={data.volunteerCount} />
        <StatCard
          label="Unread Messages"
          value={`${data.unreadContactCount} / ${data.contactCount}`}
        />
      </div>

      {/* Simple bar chart — monthly totals, last 12 months */}
      <div className="rounded-2xl bg-white border border-teal-900/10 p-6 shadow-card mb-10">
        <h2 className="font-serif text-lg font-semibold text-teal-950 mb-5">Monthly Totals</h2>
        {data.monthlyTotals.length === 0 ? (
          <p className="text-sm text-ink-soft/60">No paid donations yet.</p>
        ) : (
          <div className="flex items-end gap-3 h-40">
            {data.monthlyTotals.map((m) => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full rounded-t-md bg-terracotta-500"
                  style={{ height: `${Math.max(4, (m.totalCents / maxMonthly) * 100)}%` }}
                  title={`${m.month}: ${formatCents(m.totalCents)}`}
                />
                <p className="text-[10px] text-ink-soft/60">{m.month.slice(5)}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-2xl bg-white border border-teal-900/10 shadow-card overflow-hidden">
        <h2 className="font-serif text-lg font-semibold text-teal-950 p-6 pb-0">Recent Donations</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm mt-4">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-ink-soft/50 border-b border-teal-900/10">
                <th className="px-6 py-3">Donor</th>
                <th className="px-6 py-3">Amount</th>
                <th className="px-6 py-3">Frequency</th>
                <th className="px-6 py-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {data.recentDonations.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-6 text-ink-soft/50">
                    No paid donations yet.
                  </td>
                </tr>
              )}
              {data.recentDonations.map((d) => (
                <tr key={d.id} className="border-b border-teal-900/5 last:border-0">
                  <td className="px-6 py-3">
                    <p className="font-medium text-teal-950">{d.donorName}</p>
                    <p className="text-xs text-ink-soft/50">{d.donorEmail}</p>
                  </td>
                  <td className="px-6 py-3">{formatCents(d.amountCents)}</td>
                  <td className="px-6 py-3">{d.frequency === "MONTHLY" ? "Monthly" : "One-time"}</td>
                  <td className="px-6 py-3 text-ink-soft/60">{new Date(d.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
