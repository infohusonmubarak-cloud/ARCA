import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import Reveal from "../components/Reveal";
import { PetalMark } from "../components/Motif";
import { api } from "../lib/api";
import { PHONE_DISPLAY, PHONE_TEL, EMAIL, SOCIALS } from "../lib/contactInfo";

function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", website: "" });

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      await api.submitContact(form);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-teal-50 border border-teal-800/15 p-8 text-center">
        <h3 className="font-serif text-xl font-semibold text-teal-950 mb-2">
          Thank you, {form.name.split(" ")[0] || "friend"}.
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
            value={form.name}
            onChange={update("name")}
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
            value={form.email}
            onChange={update("email")}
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
          value={form.subject}
          onChange={update("subject")}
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
          value={form.message}
          onChange={update("message")}
          className="w-full rounded-xl border border-teal-900/15 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
        />
      </div>
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={update("website")}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <button type="submit" disabled={status === "loading"} className="btn-primary w-full sm:w-auto">
        {status === "loading" ? "Sending…" : "Send Message"}
      </button>
      {status === "error" && <p className="text-sm text-rose-700">{error}</p>}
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
                <Mail className="w-5 h-5 text-white" strokeWidth={1.75} />
              </div>
              <h3 className="font-serif text-lg font-semibold text-teal-950 mb-1">Email</h3>
              <a href={`mailto:${EMAIL}`} className="text-sm text-teal-800 link-underline break-all">
                {EMAIL}
              </a>
            </Reveal>

            <Reveal delay={140} className="rounded-2xl border border-teal-900/10 p-7">
              <div className="w-11 h-11 rounded-xl bg-terracotta-500 flex items-center justify-center mb-4">
                <Phone className="w-5 h-5 text-white" strokeWidth={1.75} />
              </div>
              <h3 className="font-serif text-lg font-semibold text-teal-950 mb-1">Phone</h3>
              <a href={`tel:${PHONE_TEL}`} className="text-sm text-teal-800 link-underline">
                {PHONE_DISPLAY}
              </a>
            </Reveal>

            <Reveal delay={180} className="rounded-2xl border border-teal-900/10 p-7">
              <div className="w-11 h-11 rounded-xl bg-saffron-400 flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5 text-white" strokeWidth={1.75} />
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
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-10 h-10 rounded-full border border-teal-900/15 flex items-center justify-center text-teal-800 hover:bg-teal-800 hover:text-white transition"
                  >
                    <s.Icon className="w-[18px] h-[18px]" />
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
