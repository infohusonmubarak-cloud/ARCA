import { NavLink } from "react-router-dom";
import { PetalMark } from "../components/Motif";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-teal-950 pt-24 px-6 text-center">
      <div>
        <PetalMark className="w-14 h-14 mx-auto text-saffron-400 mb-6" />
        <h1 className="font-serif text-4xl font-semibold text-white mb-3">Page not found</h1>
        <p className="text-white/70 mb-8">The page you're looking for doesn't exist.</p>
        <NavLink to="/" className="btn-primary">
          Return Home
        </NavLink>
      </div>
    </div>
  );
}
