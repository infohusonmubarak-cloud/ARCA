import { useState } from "react";
import { api } from "../lib/api";
import { useAdminQuery } from "./useAdminQuery";

export default function AdminContacts() {
  const { data, status, error, reload } = useAdminQuery("/contacts");
  const [updatingId, setUpdatingId] = useState(null);

  const toggleRead = async (contact) => {
    setUpdatingId(contact.id);
    try {
      await api.adminPatch(`/contacts/${contact.id}`, { read: !contact.read });
      await reload();
    } finally {
      setUpdatingId(null);
    }
  };

  if (status === "loading") return <p className="text-ink-soft/60">Loading messages…</p>;
  if (status === "error") return <p className="text-rose-700">{error}</p>;

  return (
    <div>
      <h1 className="font-serif text-2xl font-semibold text-teal-950 mb-6">
        Contact Submissions ({data.contacts.length})
      </h1>
      <div className="space-y-4">
        {data.contacts.length === 0 && <p className="text-ink-soft/50">No messages yet.</p>}
        {data.contacts.map((c) => (
          <div
            key={c.id}
            className={`rounded-2xl bg-white border p-6 shadow-card ${
              c.read ? "border-teal-900/10" : "border-terracotta-400"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
              <div>
                <p className="font-semibold text-teal-950">
                  {c.name} <span className="text-ink-soft/50 font-normal">— {c.email}</span>
                </p>
                <p className="text-xs text-ink-soft/50">{new Date(c.createdAt).toLocaleString()}</p>
              </div>
              <button
                onClick={() => toggleRead(c)}
                disabled={updatingId === c.id}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition shrink-0 ${
                  c.read ? "bg-teal-100 text-teal-800" : "bg-terracotta-100 text-terracotta-800 hover:bg-terracotta-200"
                }`}
              >
                {c.read ? "Read" : "Mark as read"}
              </button>
            </div>
            <p className="text-sm font-medium text-teal-950 mb-1">{c.subject}</p>
            <p className="text-sm text-ink-soft/75 whitespace-pre-wrap">{c.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
