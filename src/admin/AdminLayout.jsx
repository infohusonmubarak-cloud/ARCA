import { Navigate, NavLink, Outlet, useNavigate } from "react-router-dom";
import { clearSession, getAdmin, getAccessToken, getRefreshToken } from "./adminAuth";
import { api } from "../lib/api";
import { Sunburst } from "../components/Motif";

const NAV = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/volunteers", label: "Volunteers" },
  { to: "/admin/contacts", label: "Contact Submissions" },
  { to: "/admin/newsletter", label: "Newsletter" },
  { to: "/admin/security", label: "Security" },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const token = getAccessToken();
  const admin = getAdmin();

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleSignOut = async () => {
    await api.adminLogout(getRefreshToken());
    clearSession();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-sand-50 flex">
      <aside className="w-64 shrink-0 bg-teal-950 text-white flex flex-col">
        <div className="flex items-center gap-2.5 px-6 py-6 border-b border-white/10">
          <Sunburst className="w-7 h-7 text-saffron-400" />
          <span className="font-serif text-lg font-semibold">ARCA Admin</span>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="px-6 py-4 border-t border-white/10">
          <p className="text-xs text-white/50 mb-2 truncate">{admin?.email}</p>
          <button onClick={handleSignOut} className="text-sm text-saffron-300 hover:text-saffron-200">
            Sign out
          </button>
        </div>
      </aside>
      <main className="flex-1 min-w-0 p-6 sm:p-10">
        <Outlet />
      </main>
    </div>
  );
}
