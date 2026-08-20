import { NavLink } from "react-router-dom";
import {
  Music,
  BookOpen,
  Landmark,
  Moon,
  GraduationCap,
  ChevronDown,
  Users,
  Heart,
  Ticket,
  Trophy,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { PetalMark, DiamondLattice } from "../components/Motif";

const PALETTE = ["teal", "terracotta", "saffron", "rose"];
const BADGE_BG = {
  teal: "bg-teal-800",
  terracotta: "bg-terracotta-500",
  saffron: "bg-saffron-400",
  rose: "bg-rose-500",
};
const RING = {
  teal: "border-teal-800/15 hover:border-teal-800/30",
  terracotta: "border-terracotta-500/20 hover:border-terracotta-500/40",
  saffron: "border-saffron-400/25 hover:border-saffron-400/45",
  rose: "border-rose-500/20 hover:border-rose-500/40",
};

const OBJECTIVES = [
  {
    icon: Music,
    palette: "teal",
    title: "Preserving Culture Through Music",
    desc: "Keeping folk song and nasheed traditions alive and actively practiced, not just remembered.",
  },
  {
    icon: BookOpen,
    palette: "terracotta",
    title: "Developing Language Through Poetry",
    desc: "Growing Rohingya literature and poetry as a living, evolving art form for every generation.",
  },
  {
    icon: Landmark,
    palette: "saffron",
    title: "Researching Our History",
    desc: "Documenting Rohingya and Arakan history so it survives displacement and is never lost.",
  },
  {
    icon: Moon,
    palette: "rose",
    title: "Islamic Da'wah",
    desc: "Sharing Islamic teaching and values as a core part of Rohingya cultural identity.",
  },
  {
    icon: GraduationCap,
    palette: "teal",
    title: "Language Education & Research",
    desc: "Building structured curricula and research so Rohingya language is formally taught, not just spoken.",
  },
];

const EXECUTIVE_ROLES = [
  {
    title: "President",
    desc: "Leads the organization, represents ARCA publicly, and guides strategic direction in line with this constitution.",
  },
  {
    title: "Vice-President",
    desc: "Supports the President, stands in during their absence, and helps coordinate work across committees.",
  },
  {
    title: "General Secretary",
    desc: "Manages official records, correspondence, and the day-to-day administrative running of ARCA.",
  },
  {
    title: "Finance Secretary",
    desc: "Oversees membership fees, donations, and expenditures, and prepares the annual financial report.",
  },
  {
    title: "Da'wah & Research Secretary",
    desc: "Coordinates Islamic Da'wah activities and oversees research into Rohingya and Arakan history.",
  },
  {
    title: "Literature & Culture Secretary",
    desc: "Organizes poetry, nasheed, and cultural programs, and supports literary publications.",
  },
  {
    title: "Media Secretary",
    desc: "Manages ARCA's public communications, documentation, and outreach across media channels.",
  },
];

const ACTIVITIES = [
  { icon: Music, palette: "teal", title: "Music & Poetry Programs" },
  { icon: GraduationCap, palette: "terracotta", title: "Language Workshops" },
  { icon: Landmark, palette: "saffron", title: "History Seminars" },
  { icon: Moon, palette: "rose", title: "Da'wah Activities" },
  { icon: Trophy, palette: "teal", title: "Literary Competitions & Publications" },
];

const MEMBERSHIP_POINTS = [
  "Commitment to ARCA's mission and values",
  "A modest membership fee",
  "A relevant skill, craft, or knowledge to contribute",
  "A basic grounding in Islamic education",
];

const FUNDING_SOURCES = [
  { icon: Users, palette: "teal", title: "Membership Fees", desc: "The steady base that keeps ARCA running day to day." },
  { icon: Heart, palette: "terracotta", title: "Donations", desc: "Gifts from supporters who believe in this work." },
  { icon: Ticket, palette: "saffron", title: "Cultural Activity Income", desc: "Proceeds from festivals, workshops, and events." },
];

function OrgBox({ title, subtitle, tone = "solid", small = false }) {
  const styles =
    tone === "dark"
      ? "bg-teal-950 text-white border-transparent shadow-soft"
      : tone === "outline"
      ? "bg-white text-teal-950 border-dashed border-teal-800/30"
      : "bg-white text-teal-950 border-teal-900/10 shadow-card";
  return (
    <div className={`rounded-2xl border px-6 py-4 text-center ${styles} ${small ? "max-w-[220px]" : "w-full max-w-sm"}`}>
      <p className="font-serif text-lg font-semibold leading-tight">{title}</p>
      {subtitle && (
        <p className={`text-xs mt-1 uppercase tracking-wider ${tone === "dark" ? "text-saffron-300" : "text-terracotta-600"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

function Connector() {
  return <ChevronDown className="w-6 h-6 text-teal-900/30 my-1" aria-hidden="true" />;
}

export default function Constitution() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-teal-950 pt-36 pb-20 sm:pt-44 sm:pb-24 overflow-hidden">
        <PetalMark className="absolute -right-16 top-10 w-72 h-72 text-white/5" />
        <div className="container-arca relative">
          <Reveal>
            <p className="eyebrow text-saffron-300 mb-4">Governance</p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white max-w-3xl leading-tight">
              Our Constitution
            </h1>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-6 max-w-2xl text-lg text-white/75 leading-relaxed">
              ARCA was formed to protect Rohingya heritage — through music, poetry, history,
              Da'wah, and language development — and to make sure that heritage is carried
              forward with clear, accountable leadership.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Pull-quote motto */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-arca">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="font-serif text-3xl sm:text-5xl font-medium text-teal-950 leading-tight">
              &ldquo;My Culture is My Heritage&rdquo;
            </p>
            <span className="mt-6 inline-block h-1 w-24 rounded-full bg-gradient-to-r from-terracotta-500 via-saffron-400 to-rose-500" />
          </Reveal>
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-teal-50 py-20 sm:py-24">
        <div className="container-arca">
          <Reveal className="max-w-3xl">
            <p className="eyebrow mb-3">Who We Are</p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-teal-950 mb-5">
              Arakan Rohingya Cultural Association
            </h2>
            <p className="text-ink-soft/80 leading-relaxed">
              ARCA is a <strong className="text-teal-900">non-profit, non-political, cultural
              organization</strong>. We exist solely to preserve and grow Rohingya heritage — we
              do not represent any political party or faction, and we operate transparently for
              the benefit of the community we serve.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Aims & Objectives */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-arca">
          <SectionHeading
            eyebrow="Aims & Objectives"
            title="Five commitments that guide everything we do"
            description="Every program ARCA runs traces back to one of these five founding objectives."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {OBJECTIVES.map((o, i) => (
              <Reveal key={o.title} delay={i * 80}>
                <div className={`h-full rounded-2xl border bg-sand-50 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card ${RING[o.palette]}`}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${BADGE_BG[o.palette]}`}>
                    <o.icon className="w-6 h-6 text-white" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-serif text-base font-semibold text-teal-950 mb-2 leading-snug">
                    {o.title}
                  </h3>
                  <p className="text-sm text-ink-soft/75 leading-relaxed">{o.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Organizational Structure */}
      <section className="bg-rose-50 py-20 sm:py-28">
        <div className="container-arca">
          <SectionHeading
            eyebrow="Organizational Structure"
            title="Clear leadership, clear accountability"
            description="Authority flows from the Shura Committee down through elected leadership, with an Advisory Council supporting the Executive Committee at every step."
          />

          <Reveal delay={100} className="mt-14 flex flex-col items-center">
            <OrgBox title="Shura Committee" subtitle="Highest Authority" tone="dark" />
            <Connector />
            <div className="w-full flex flex-col lg:flex-row items-center lg:items-start justify-center gap-3 lg:gap-6">
              <div className="flex flex-col items-center flex-1 max-w-sm">
                <OrgBox title="Executive Committee" subtitle="Day-to-Day Leadership" />
              </div>
              <div className="flex lg:flex-col items-center gap-2 pt-0 lg:pt-9 text-teal-900/30">
                <span className="hidden lg:block h-px w-10 border-t border-dashed border-teal-900/30" />
                <span className="text-[10px] uppercase tracking-wider">advises</span>
                <span className="lg:hidden h-6 w-px border-l border-dashed border-teal-900/30" />
              </div>
              <div className="flex flex-col items-center">
                <OrgBox title="Advisory Council" subtitle="Guidance & Support" tone="outline" small />
              </div>
            </div>
            <Connector />
            <OrgBox title="General Council" subtitle="General Membership Body" />
          </Reveal>

          <Reveal delay={200} className="mt-20">
            <h3 className="font-serif text-xl font-semibold text-teal-950 mb-2 text-center">
              The Executive Committee
            </h3>
            <p className="text-sm text-ink-soft/70 text-center max-w-xl mx-auto mb-10">
              Seven elected roles run ARCA's day-to-day work, each accountable to the Shura and
              General Council.
            </p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {EXECUTIVE_ROLES.map((role, i) => {
                const palette = PALETTE[i % PALETTE.length];
                return (
                  <div
                    key={role.title}
                    className={`rounded-2xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card ${RING[palette]}`}
                  >
                    <span className={`inline-block w-2 h-2 rounded-full mb-3 ${BADGE_BG[palette]}`} />
                    <h4 className="font-serif text-base font-semibold text-teal-950 mb-1.5">{role.title}</h4>
                    <p className="text-sm text-ink-soft/70 leading-relaxed">{role.desc}</p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* What We Do */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-arca">
          <SectionHeading
            eyebrow="What We Do"
            title="Five activities, carried out constitution to community"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {ACTIVITIES.map((a, i) => (
              <Reveal key={a.title} delay={i * 80}>
                <div className="h-full rounded-2xl border border-teal-900/10 bg-sand-50 p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card">
                  <div className={`w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-4 ${BADGE_BG[a.palette]}`}>
                    <a.icon className="w-6 h-6 text-white" strokeWidth={1.75} />
                  </div>
                  <p className="font-serif text-sm font-semibold text-teal-950 leading-snug">{a.title}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Membership */}
      <section className="bg-saffron-50 py-20 sm:py-24">
        <div className="container-arca grid gap-10 lg:grid-cols-2 items-center">
          <Reveal>
            <p className="eyebrow mb-3">Membership</p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-teal-950 mb-5">
              Joining ARCA is an invitation, not a barrier
            </h2>
            <p className="text-ink-soft/80 leading-relaxed">
              We welcome anyone who shares our commitment to Rohingya culture and wants to help
              carry it forward. Membership is simple and grounded in a few basics:
            </p>
          </Reveal>
          <Reveal delay={150}>
            <ul className="grid sm:grid-cols-2 gap-3">
              {MEMBERSHIP_POINTS.map((point) => (
                <li
                  key={point}
                  className="rounded-xl bg-white border border-teal-900/10 px-4 py-3 text-sm text-ink-soft/80 leading-snug"
                >
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Funding & Transparency */}
      <section className="bg-teal-50 py-20 sm:py-28">
        <div className="container-arca">
          <SectionHeading
            eyebrow="Funding & Transparency"
            title="Funded by our community, accountable to our community"
            description="Every taka ARCA receives is allocated transparently according to the constitution, with a full annual report shared with members at Eid-ul-Fitr each year."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {FUNDING_SOURCES.map((f, i) => (
              <Reveal key={f.title} delay={i * 100}>
                <div className="h-full rounded-2xl border border-teal-900/10 bg-white p-7 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card">
                  <div className={`w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-5 ${BADGE_BG[f.palette]}`}>
                    <f.icon className="w-6 h-6 text-white" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-serif text-base font-semibold text-teal-950 mb-2">{f.title}</h3>
                  <p className="text-sm text-ink-soft/75 leading-relaxed">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={300} className="mt-10 text-center">
            <NavLink to="/donate" className="btn-primary">
              See How Your Donation Helps
            </NavLink>
          </Reveal>
        </div>
      </section>

      {/* Governance Meetings */}
      <section className="relative bg-teal-950 py-20 sm:py-24 overflow-hidden">
        <DiamondLattice className="absolute top-0 left-0 w-full h-8 text-saffron-400/40" />
        <div className="container-arca relative max-w-3xl mx-auto text-center">
          <Reveal>
            <p className="eyebrow text-saffron-300 mb-4">Accountability</p>
            <p className="text-lg text-white/85 leading-relaxed">
              ARCA holds regular committee meetings throughout the year, plus{" "}
              <strong className="text-white">two mandatory in-person gatherings</strong> around
              the two Eids, where leadership reports openly to the full membership on our
              development, income, and expenses. Governance here isn't a formality — it's how we
              earn the trust this work depends on.
            </p>
          </Reveal>
        </div>
        <DiamondLattice className="absolute bottom-0 left-0 w-full h-8 text-saffron-400/40 rotate-180" />
      </section>
    </div>
  );
}
