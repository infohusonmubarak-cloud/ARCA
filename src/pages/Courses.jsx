import { NavLink } from "react-router-dom";
import { Languages, PenTool, Mic, Moon, Landmark, Phone } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { PetalMark } from "../components/Motif";
import { WhatsAppIcon } from "../components/SocialIcons";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "../lib/contactInfo";

// PLACEHOLDER CONTENT — everything in this file (course names, descriptions,
// and especially the "format" field on each card) is a realistic starting
// point built from ARCA's known program areas, NOT confirmed curriculum.
// Before launch, confirm with ARCA: exact course names, actual schedules,
// whether there are any fees, and target age groups for each course —
// none of that is documented yet, so none of it is asserted here as fact.
const COURSES = [
  {
    icon: Languages,
    palette: "teal",
    title: "Rohingya Language & Literacy",
    desc: "Reading, writing, and speaking Rohingya from the ground up — for learners who grew up with the spoken language but never had formal instruction in it.",
    format: "Weekly sessions [PLACEHOLDER — confirm with ARCA]",
  },
  {
    icon: PenTool,
    palette: "terracotta",
    title: "Poetry & Ghazal Writing",
    desc: "Classical and contemporary Rohingya verse — reading the greats, then writing your own poetry and ghazals with guidance from experienced poets.",
    format: "Weekly sessions [PLACEHOLDER — confirm with ARCA]",
  },
  {
    icon: Mic,
    palette: "saffron",
    title: "Nasheed & Vocal Training",
    desc: "Devotional song technique, breath control, and repertoire — training grounded in the nasheed tradition, open to complete beginners.",
    format: "Weekly sessions [PLACEHOLDER — confirm with ARCA]",
  },
  {
    icon: Moon,
    palette: "rose",
    title: "Islamic Studies & Da'wah",
    desc: "Core Islamic education alongside practical Da'wah training, for those looking to deepen their own knowledge or teach others.",
    format: "Weekly sessions [PLACEHOLDER — confirm with ARCA]",
  },
  {
    icon: Landmark,
    palette: "teal",
    title: "History of Arakan & the Rohingya People",
    desc: "A structured look at Rohingya and Arakan history — oral tradition, documented record, and the story of a people, told in full.",
    format: "Seminar series [PLACEHOLDER — confirm with ARCA]",
  },
];

export default function Courses() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-teal-950 pt-36 pb-20 sm:pt-44 sm:pb-24 overflow-hidden">
        <PetalMark className="absolute -right-16 top-10 w-72 h-72 text-white/5" />
        <div className="container-arca relative">
          <Reveal>
            <p className="eyebrow text-saffron-300 mb-4">Our Courses</p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white max-w-3xl leading-tight">
              Structured learning, rooted in heritage
            </h1>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-6 max-w-2xl text-lg text-white/75 leading-relaxed">
              Beyond our open community programs, ARCA offers more structured courses in
              Rohingya language, poetry and literature, nasheed and music, and Islamic studies —
              open to both youth and adults in the community.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Editorial note — visible so ARCA (and any reader) knows this page is a
          starting structure, not a confirmed course catalog yet. */}
      <section className="bg-saffron-50 border-b border-saffron-200/60">
        <div className="container-arca py-4">
          <p className="text-xs sm:text-sm text-terracotta-800 text-center">
            This page outlines ARCA's course areas. Exact course names, schedules, fees, and age
            groups are still being finalized — details marked{" "}
            <span className="font-semibold">[PLACEHOLDER]</span> below.
          </p>
        </div>
      </section>

      {/* Course cards */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-arca">
          <SectionHeading
            eyebrow="Course Areas"
            title="Five areas of structured study"
            description="Each area draws on ARCA's existing programs, taught more formally for learners who want to go deeper."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {COURSES.map((c, i) => (
              <Reveal key={c.title} delay={i * 90}>
                <div className="h-full rounded-2xl border border-teal-900/10 bg-sand-50 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
                      { teal: "bg-teal-800", terracotta: "bg-terracotta-500", saffron: "bg-saffron-400", rose: "bg-rose-500" }[c.palette]
                    }`}
                  >
                    <c.icon className="w-6 h-6 text-white" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-teal-950 mb-2">{c.title}</h3>
                  <p className="text-sm text-ink-soft/75 leading-relaxed mb-4">{c.desc}</p>
                  <p className="text-xs font-medium text-terracotta-700 bg-terracotta-50 border border-terracotta-200 rounded-full px-3 py-1.5 w-fit">
                    {c.format}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How to enroll */}
      <section className="relative bg-teal-900 py-20 sm:py-24 overflow-hidden">
        <div className="container-arca relative text-center max-w-2xl mx-auto">
          <Reveal>
            <p className="eyebrow text-saffron-300 mb-4">How to Enroll</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-5">
              Enrollment is simple — just reach out
            </h2>
            <p className="text-white/75 leading-relaxed mb-9">
              Courses are arranged informally through our community, not an online sign-up form.
              Message us on WhatsApp, call, or use our contact form and we'll walk you through
              what's available and when the next session starts.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Message on WhatsApp
              </a>
              <a href={`tel:${PHONE_TEL}`} className="btn-secondary">
                <Phone className="w-4 h-4" strokeWidth={1.75} />
                {PHONE_DISPLAY}
              </a>
              <NavLink to="/contact" className="btn-secondary">
                Contact Form
              </NavLink>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
