import { Routes, Route } from "react-router-dom";
import AdminLogin from "./AdminLogin";
import AdminLayout from "./AdminLayout";
import AdminDashboard from "./AdminDashboard";
import AdminVolunteers from "./AdminVolunteers";
import AdminContacts from "./AdminContacts";
import AdminNewsletter from "./AdminNewsletter";
import AdminSecurity from "./AdminSecurity";

export default function AdminApp() {
  return (
    <Routes>
      <Route path="login" element={<AdminLogin />} />
      <Route element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="volunteers" element={<AdminVolunteers />} />
        <Route path="contacts" element={<AdminContacts />} />
        <Route path="newsletter" element={<AdminNewsletter />} />
        <Route path="security" element={<AdminSecurity />} />
      </Route>
    </Routes>
  );
}
