import { useState } from "react";
import { NavLink } from "react-router-dom";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import ImagePlaceholder from "../components/ImagePlaceholder";
import { PetalMark } from "../components/Motif";
import { api } from "../lib/api";

const VOLUNTEER_ROLES = [
  "Language & literacy teaching",
  "Poetry / nasheed instruction",
  "Event coordination",
  "Photography & documentation",
  "Translation (English / Bengali / Rohingya)",
  "Remote / fundraising support",
];

function VolunteerForm() {
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: VOLUNTEER_ROLES[0],
    message: "",
    website: "",
  });

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      await api.submitVolunteer({
        name: form.name,
        email: form.email,
        interestArea: form.role,
        message: form.message,
        website: form.website,
      });
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-teal-50 border border-teal-800/15 p-8 text-center">
        <h3 className="font-serif text-xl font-semibold text-teal-950 mb-2">Thank you, {form.name.split(" ")[0] || "friend"}.</h3>
        <p className="text-ink-soft/80 text-sm">
          We've received your interest in volunteering. Our team will reach out within a week
          with next steps.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-teal-950 mb-1.5" htmlFor="vol-name">
            Full name
          </label>
          <input
            id="vol-name"
            required
            value={form.name}
            onChange={update("name")}
            className="w-full rounded-xl border border-teal-900/15 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-teal-950 mb-1.5" htmlFor="vol-email">
            Email
          </label>
          <input
            id="vol-email"
            type="email"
            required
            value={form.email}
            onChange={update("email")}
            className="w-full rounded-xl border border-teal-900/15 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-teal-950 mb-1.5" htmlFor="vol-role">
          Area of interest
        </label>
        <select
          id="vol-role"
          value={form.role}
          onChange={update("role")}
          className="w-full rounded-xl border border-teal-900/15 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal-600 bg-white"
        >
          {VOLUNTEER_ROLES.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-teal-950 mb-1.5" htmlFor="vol-message">
          Tell us about yourself
        </label>
        <textarea
          id="vol-message"
          rows={4}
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
        {status === "loading" ? "Submitting…" : "Submit interest"}
      </button>
      {status === "error" && <p className="text-sm text-rose-700">{error}</p>}
    </form>
  );
}

export default function GetInvolved() {
  return (
    <div>
      <section className="relative bg-teal-950 pt-36 pb-20 sm:pt-44 sm:pb-24 overflow-hidden">
        <PetalMark className="absolute -right-16 top-16 w-60 h-60 text-white/5" />
        <div className="container-arca relative">
          <Reveal>
            <p className="eyebrow text-saffron-300 mb-4">Get Involved</p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white max-w-3xl leading-tight">
              Culture is kept alive by many hands
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/75 leading-relaxed">
              Whether you can give an afternoon, a season, or an ongoing partnership — there's a
              place for you in this work.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Volunteer */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-arca grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow mb-3">Volunteer</p>
            <h2 className="font-serif text-3xl font-semibold text-teal-950 mb-5">
              Share your time and skills
            </h2>
            <p className="text-ink-soft/80 leading-relaxed mb-8">
              From teaching a weekly literacy class to helping document an oral history session,
              our volunteers are the backbone of every program we run. No experience with camp
              life is required — just patience, respect, and a willingness to learn from the
              community you're supporting.
            </p>
            <ImagePlaceholder label="Volunteers leading a youth workshop" palette="teal" aspect="aspect-[16/10]" />
          </Reveal>
          <Reveal delay={150} className="rounded-2xl bg-sand-100 p-7 sm:p-9">
            <VolunteerForm />
          </Reveal>
        </div>
      </section>

      {/* Partnerships */}
      <section className="bg-sand-100 py-20 sm:py-28">
        <div className="container-arca grid gap-12 lg:grid-cols-2 items-center">
          <Reveal delay={150} className="lg:order-2">
            <ImagePlaceholder label="Partnership site visit with a regional NGO" palette="terracotta" aspect="aspect-[4/3]" />
          </Reveal>
          <Reveal className="lg:order-1">
            <p className="eyebrow mb-3">Partner With Us</p>
            <h2 className="font-serif text-3xl font-semibold text-teal-950 mb-5">
              For NGOs and cultural institutions
            </h2>
            <p className="text-ink-soft/80 leading-relaxed mb-4">
              ARCA collaborates with humanitarian organizations, universities, and cultural
              institutions on joint programming, research access, and resource sharing. We're
              especially interested in partners who can support archival preservation,
              translation, and youth mentorship at scale.
            </p>
            <p className="text-ink-soft/80 leading-relaxed mb-6">
              If your organization shares our belief that cultural continuity is essential to
              dignity in displacement, we'd welcome a conversation.
            </p>
            <a href="mailto:partnerships@arcaculture.org" className="btn-outline w-fit">
              partnerships@arcaculture.org
            </a>
          </Reveal>
        </div>
      </section>

      {/* Newsletter / Contact */}
      <section className="bg-teal-950 py-20 sm:py-24">
        <div className="container-arca text-center max-w-2xl mx-auto">
          <SectionHeading
            eyebrow="Keep In Touch"
            title="Not ready to commit? Start with our updates."
            align="center"
            light
          />
          <p className="mt-6 text-white/70 text-sm">
            Have a specific idea for collaboration? Reach out directly via our{" "}
            <NavLink to="/contact" className="text-saffron-300 link-underline">
              contact page
            </NavLink>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
