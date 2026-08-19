import { useState } from "react";
import { NavLink } from "react-router-dom";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import ImagePlaceholder from "../components/ImagePlaceholder";
import { PetalMark, Sunburst } from "../components/Motif";

const PRESETS = [25, 50, 100, 250];

const BREAKDOWN = [
  { amount: "$25", desc: "Poetry workshop supplies — notebooks, pens, and printed verse — for 10 youth.", palette: "terracotta" },
  { amount: "$50", desc: "One evening nasheed circle, including instruments and a teaching elder's stipend.", palette: "teal" },
  { amount: "$100", desc: "A month of language classes for a group of 15 children.", palette: "saffron" },
  { amount: "$250", desc: "Venue and materials for a full-day cultural festival for one camp block.", palette: "rose" },
];

const METHODS = [
  { name: "Credit / Debit Card", note: "Visa, Mastercard, American Express" },
  { name: "PayPal", note: "Pay securely with your PayPal account" },
  { name: "Bank Transfer", note: "Direct transfer — details provided after selection" },
  { name: "Mobile Payment", note: "bKash / Nagad, for supporters in Bangladesh" },
];

export default function Donate() {
  const [recurring, setRecurring] = useState(false);
  const [amount, setAmount] = useState(50);
  const [custom, setCustom] = useState("");
  const [method, setMethod] = useState(METHODS[0].name);
  const [submitted, setSubmitted] = useState(false);
  const [donorName, setDonorName] = useState("");

  const effectiveAmount = custom ? Number(custom) : amount;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-teal-950 pt-24 px-6">
        <Reveal className="max-w-lg text-center">
          <PetalMark className="w-16 h-16 mx-auto text-saffron-400 mb-6" />
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-4">
            Shukria, {donorName.split(" ")[0] || "friend"}.
          </h1>
          <p className="text-white/75 leading-relaxed mb-3">
            Your {recurring ? "monthly" : "one-time"} gift of{" "}
            <span className="text-saffron-300 font-semibold">${effectiveAmount || 0}</span> helps
            keep Rohingya poetry, song, and story alive for the next generation.
          </p>
          <p className="text-white/60 text-sm leading-relaxed mb-8">
            This is a demonstration confirmation — no payment has actually been processed. Connect
            a real payment processor (Stripe, PayPal, etc.) before taking this live.
          </p>
          <NavLink to="/" className="btn-primary">
            Return Home
          </NavLink>
        </Reveal>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-teal-950 pt-36 pb-20 sm:pt-44 sm:pb-24 overflow-hidden">
        <PetalMark className="absolute -left-16 -top-10 w-64 h-64 text-white/5" />
        <div className="container-arca relative grid gap-12 lg:grid-cols-2 items-center">
          <Reveal>
            <p className="eyebrow text-saffron-300 mb-4">Donate</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white leading-tight">
              Your gift keeps a culture singing
            </h1>
            <p className="mt-6 text-lg text-white/75 leading-relaxed">
              Every donation goes directly toward instruments, teaching materials, workshop
              venues, and stipends for the elders and educators who pass down Rohingya heritage.
              No overhead layers, no guesswork — just culture, funded.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <ImagePlaceholder label="Children learning traditional instruments" palette="saffron" aspect="aspect-[4/3]" />
          </Reveal>
        </div>
      </section>

      {/* Where it goes */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-arca">
          <SectionHeading
            eyebrow="Transparency"
            title="Where your donation goes"
            description="We keep our spending specific and visible — here's exactly what different gift sizes make possible."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BREAKDOWN.map((b, i) => (
              <Reveal key={b.amount} delay={i * 90}>
                <div className="h-full rounded-2xl border border-teal-900/10 p-7 hover:shadow-card hover:-translate-y-1 transition-all duration-300">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${
                      { terracotta: "bg-terracotta-500", teal: "bg-teal-800", saffron: "bg-saffron-400", rose: "bg-rose-500" }[b.palette]
                    }`}
                  >
                    <Sunburst className="w-5 h-5 text-white" />
                  </div>
                  <p className="font-serif text-2xl font-semibold text-teal-950 mb-2">{b.amount}</p>
                  <p className="text-sm text-ink-soft/80 leading-relaxed">{b.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Donation form */}
      <section className="bg-sand-100 py-20 sm:py-28">
        <div className="container-arca grid gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-3 rounded-3xl bg-white p-7 sm:p-10 shadow-card">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Frequency toggle */}
              <div>
                <p className="text-sm font-semibold text-teal-950 mb-3">Frequency</p>
                <div className="inline-flex rounded-full bg-sand-100 p-1">
                  {[
                    { key: false, label: "One-time" },
                    { key: true, label: "Monthly" },
                  ].map((opt) => (
                    <button
                      type="button"
                      key={opt.label}
                      onClick={() => setRecurring(opt.key)}
                      className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                        recurring === opt.key ? "bg-teal-800 text-white shadow-soft" : "text-ink-soft/70"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount selector */}
              <div>
                <p className="text-sm font-semibold text-teal-950 mb-3">Amount (USD)</p>
                <div className="grid grid-cols-4 gap-3">
                  {PRESETS.map((p) => (
                    <button
                      type="button"
                      key={p}
                      onClick={() => {
                        setAmount(p);
                        setCustom("");
                      }}
                      className={`rounded-xl border py-3 text-sm font-semibold transition-all duration-200 ${
                        !custom && amount === p
                          ? "border-terracotta-500 bg-terracotta-50 text-terracotta-700"
                          : "border-teal-900/15 text-ink-soft/80 hover:border-teal-900/30"
                      }`}
                    >
                      ${p}
                    </button>
                  ))}
                </div>
                <div className="mt-3 relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft/50 text-sm">$</span>
                  <input
                    type="number"
                    min="1"
                    placeholder="Custom amount"
                    value={custom}
                    onChange={(e) => setCustom(e.target.value)}
                    className="w-full rounded-xl border border-teal-900/15 pl-8 pr-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                  />
                </div>
              </div>

              {/* Donor info */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-teal-950 mb-1.5" htmlFor="donor-name">
                    Full name
                  </label>
                  <input
                    id="donor-name"
                    required
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full rounded-xl border border-teal-900/15 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-teal-950 mb-1.5" htmlFor="donor-email">
                    Email
                  </label>
                  <input
                    id="donor-email"
                    type="email"
                    required
                    className="w-full rounded-xl border border-teal-900/15 px-4 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                  />
                </div>
              </div>

              {/* Payment method */}
              <div>
                <p className="text-sm font-semibold text-teal-950 mb-3">Payment method</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {METHODS.map((m) => (
                    <button
                      type="button"
                      key={m.name}
                      onClick={() => setMethod(m.name)}
                      className={`text-left rounded-xl border px-4 py-3 transition-all duration-200 ${
                        method === m.name
                          ? "border-terracotta-500 bg-terracotta-50"
                          : "border-teal-900/15 hover:border-teal-900/30"
                      }`}
                    >
                      <p className="text-sm font-semibold text-teal-950">{m.name}</p>
                      <p className="text-xs text-ink-soft/60 mt-0.5">{m.note}</p>
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" className="btn-primary w-full text-base py-4">
                Donate ${effectiveAmount || 0}
                {recurring ? " / month" : ""}
              </button>
              <p className="text-xs text-center text-ink-soft/50">
                Demo checkout — no live payment processor is connected yet.
              </p>
            </form>
          </Reveal>

          {/* Trust signals */}
          <div className="lg:col-span-2 space-y-6">
            <Reveal delay={100} className="rounded-2xl bg-teal-900 p-7 text-white">
              <h3 className="font-serif text-lg font-semibold mb-3">Our transparency promise</h3>
              <p className="text-sm text-white/75 leading-relaxed">
                Every dollar is tracked against a specific program line — teaching materials,
                elder stipends, venue costs, or archival equipment. We publish an annual summary
                of spending to our community and supporters.
              </p>
            </Reveal>
            <Reveal delay={180} className="rounded-2xl border border-teal-900/10 p-7">
              <h3 className="font-serif text-lg font-semibold text-teal-950 mb-3">Questions about giving?</h3>
              <p className="text-sm text-ink-soft/80 leading-relaxed mb-4">
                Reach our team directly — we're happy to talk through recurring gifts,
                organizational giving, or in-kind donations of instruments and books.
              </p>
              <a href="mailto:give@arcaculture.org" className="text-teal-800 font-semibold text-sm link-underline">
                give@arcaculture.org
              </a>
            </Reveal>
            <Reveal delay={260} className="rounded-2xl border border-teal-900/10 p-7">
              <h3 className="font-serif text-lg font-semibold text-teal-950 mb-3">Other ways to help</h3>
              <p className="text-sm text-ink-soft/80 leading-relaxed mb-4">
                Not able to give financially right now? Volunteering your time or skills is just
                as valuable to our programs.
              </p>
              <NavLink to="/get-involved" className="text-teal-800 font-semibold text-sm link-underline">
                See volunteer opportunities →
              </NavLink>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
