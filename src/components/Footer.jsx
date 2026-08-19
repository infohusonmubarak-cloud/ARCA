import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";
import NewsletterForm from "./NewsletterForm";

const SOCIALS = [
  { label: "Facebook", href: "https://facebook.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "YouTube", href: "https://youtube.com" },
];

export default function Footer() {
  return (
    <footer className="relative bg-teal-950 text-white overflow-hidden">
      <div className="absolute inset-0 bg-grain opacity-[0.06] pointer-events-none" />
      <div className="container-arca relative py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <span className="inline-flex items-center rounded-xl bg-white/95 px-3 py-2 shadow-soft mb-5">
            <img src={logo} alt="ARCA — Arakan Rohingya Cultural Association" className="h-11 w-auto" />
          </span>
          <p className="text-sm text-white/70 leading-relaxed max-w-xs">
            Arakan Rohingya Cultural Association — reviving the soul of a people through
            language, poetry, nasheed, and story, in Cox's Bazar and beyond.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-saffron-300 mb-4">
            Explore
          </h3>
          <ul className="space-y-3 text-sm text-white/75">
            <li><NavLink to="/about" className="hover:text-white transition">About Us</NavLink></li>
            <li><NavLink to="/programs" className="hover:text-white transition">Our Programs</NavLink></li>
            <li><NavLink to="/gallery" className="hover:text-white transition">Gallery &amp; Stories</NavLink></li>
            <li><NavLink to="/get-involved" className="hover:text-white transition">Get Involved</NavLink></li>
            <li><NavLink to="/donate" className="hover:text-white transition">Donate</NavLink></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-saffron-300 mb-4">
            Connect
          </h3>
          <ul className="space-y-3 text-sm text-white/75">
            <li><NavLink to="/contact" className="hover:text-white transition">Contact Us</NavLink></li>
            <li><a href="mailto:hello@arcaculture.org" className="hover:text-white transition">hello@arcaculture.org</a></li>
            <li>Cox's Bazar, Bangladesh</li>
          </ul>
          <div className="flex gap-4 mt-5">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-xs hover:bg-white/10 hover:border-white/50 transition"
              >
                {s.label[0]}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-saffron-300 mb-4">
            Stay in touch
          </h3>
          <p className="text-sm text-white/70 mb-4">
            Occasional stories from our community — no spam, ever.
          </p>
          <NewsletterForm variant="dark" />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-arca py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>&copy; {new Date().getFullYear()} Arakan Rohingya Cultural Association. All rights reserved.</p>
          <p>Built with care, for a community that carries its culture forward.</p>
        </div>
      </div>
    </footer>
  );
}
