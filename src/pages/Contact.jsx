import { useState } from "react";
import Reveal from "../components/Reveal";
import { PetalMark, Sunburst } from "../components/Motif";

const SOCIALS = [
  { label: "Facebook", href: "https://facebook.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "YouTube", href: "https://youtube.com" },
];

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-teal-50 border border-teal-800/15 p-8 text-center">
        <h3 className="font-serif text-xl font-semibold text-teal-950 mb-2">
          Thank you, {name.split(" ")[0] || "friend"}.
        </h3>
        <p className="text-ink-soft/80 text-sm">
          We've received your message and will respond within 2–3 business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-teal-950 mb-1.5" htmlFor="c-name">
            Full name
          </label>
          <input
            id="c-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-teal-900/15 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-teal-950 mb-1.5" htmlFor="c-email">
            Email
          </label>
          <input
            id="c-email"
            type="email"
            required
            className="w-full rounded-xl border border-teal-900/15 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-teal-950 mb-1.5" htmlFor="c-subject">
          Subject
        </label>
        <input
          id="c-subject"
          required
          className="w-full rounded-xl border border-teal-900/15 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-teal-950 mb-1.5" htmlFor="c-message">
          Message
        </label>
        <textarea
          id="c-message"
          rows={5}
          required
          className="w-full rounded-xl border border-teal-900/15 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
        />
      </div>
      <button type="submit" className="btn-primary w-full sm:w-auto">
        Send Message
      </button>
    </form>
  );
}

export default function Contact() {
  return (
    <div>
      <section className="relative bg-teal-950 pt-36 pb-20 sm:pt-44 sm:pb-24 overflow-hidden">
        <PetalMark className="absolute -right-16 top-10 w-64 h-64 text-white/5" />
        <div className="container-arca relative">
          <Reveal>
            <p className="eyebrow text-saffron-300 mb-4">Contact</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
              We'd love to hear from you
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/75 leading-relaxed">
              Questions, partnership ideas, press inquiries, or just words of encouragement —
              reach out any time.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="container-arca grid gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-3 rounded-3xl bg-sand-100 p-7 sm:p-10">
            <ContactForm />
          </Reveal>

          <div className="lg:col-span-2 space-y-6">
            <Reveal delay={100} className="rounded-2xl border border-teal-900/10 p-7">
              <div className="w-11 h-11 rounded-xl bg-teal-800 flex items-center justify-center mb-4">
                <Sunburst className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-teal-950 mb-1">Email</h3>
              <a href="mailto:hello@arcaculture.org" className="text-sm text-teal-800 link-underline">
                hello@arcaculture.org
              </a>
            </Reveal>

            <Reveal delay={180} className="rounded-2xl border border-teal-900/10 p-7">
              <div className="w-11 h-11 rounded-xl bg-terracotta-500 flex items-center justify-center mb-4">
                <Sunburst className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-teal-950 mb-1">Location</h3>
              <p className="text-sm text-ink-soft/80 leading-relaxed">
                Cox's Bazar, Bangladesh
              </p>
              <p className="text-xs text-ink-soft/50 mt-1">
                For the safety of the community we serve, we do not publish specific camp
                locations. Contact us for meeting arrangements.
              </p>
            </Reveal>

            <Reveal delay={260} className="rounded-2xl border border-teal-900/10 p-7">
              <h3 className="font-serif text-lg font-semibold text-teal-950 mb-4">Follow along</h3>
              <div className="flex gap-3">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="w-10 h-10 rounded-full border border-teal-900/15 flex items-center justify-center text-sm text-teal-800 hover:bg-teal-800 hover:text-white transition"
                  >
                    {s.label[0]}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
