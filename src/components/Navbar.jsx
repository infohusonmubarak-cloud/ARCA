import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";

const LINKS = [
  { to: "/about", label: "About" },
  { to: "/programs", label: "Programs" },
  { to: "/courses", label: "Our Courses" },
  { to: "/library", label: "Library" },
  { to: "/gallery", label: "Gallery & Stories" },
  { to: "/get-involved", label: "Get Involved" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        open
          ? "bg-teal-900 py-2"
          : solid
          ? "bg-teal-900/95 backdrop-blur-md shadow-soft py-2"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="container-arca flex items-center justify-between">
        <NavLink to="/" className="flex items-center group">
          <span
            className={`flex items-center rounded-xl bg-white/95 shadow-soft transition-all duration-300 group-hover:bg-white ${
              solid ? "px-2 py-1" : "px-2.5 py-1.5"
            }`}
          >
            <img
              src={logo}
              alt="ARCA — Arakan Rohingya Cultural Association"
              className={`w-auto transition-all duration-300 ${solid ? "h-8" : "h-10"}`}
            />
          </span>
        </NavLink>

        <div className="hidden lg:flex items-center gap-8">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide link-underline ${
                  isActive ? "text-saffron-300" : "text-white/90 hover:text-white"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <NavLink to="/donate" className="btn-primary">
            Donate
          </NavLink>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden relative z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5 text-white"
        >
          <span className={`block h-0.5 w-6 bg-current transition-transform duration-300 ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-6 bg-current transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`} />
          <span className={`block h-0.5 w-6 bg-current transition-transform duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      <div
        className={`lg:hidden fixed inset-0 top-0 overflow-y-auto bg-teal-900 transition-all duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="container-arca pt-28 flex flex-col gap-6">
          <span className="flex items-center w-fit rounded-xl bg-white/95 px-2.5 py-1.5 shadow-soft mb-2">
            <img src={logo} alt="ARCA" className="h-9 w-auto" />
          </span>
          {LINKS.map((l, i) => (
            <NavLink
              key={l.to}
              to={l.to}
              style={{ transitionDelay: open ? `${i * 60}ms` : "0ms" }}
              className={({ isActive }) =>
                `font-serif text-3xl transition-all duration-300 ${
                  open ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
                } ${isActive ? "text-saffron-300" : "text-white"}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <NavLink to="/donate" className="btn-primary w-fit mt-4">
            Donate
          </NavLink>
        </div>
      </div>
    </header>
  );
}
