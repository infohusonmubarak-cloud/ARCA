import { NavLink } from "react-router-dom";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import ImagePlaceholder from "../components/ImagePlaceholder";
import { PetalMark } from "../components/Motif";

const TIMELINE = [
  {
    year: "2019",
    title: "A circle of five",
    desc: "A handful of young Rohingya poets and teachers began meeting informally to recite verse and teach children the alphabet of their mother tongue.",
  },
  {
    year: "2020",
    title: "First nasheed evenings",
    desc: "Weekly devotional song gatherings started in a single camp block, drawing elders and children together for the first time since displacement.",
  },
  {
    year: "2022",
    title: "ARCA formally organizes",
    desc: "The group formalized as the Arakan Rohingya Cultural Association, partnering with community leaders across nine camp sectors.",
  },
  {
    year: "2024",
    title: "Oral history archive begins",
    desc: "ARCA started systematically recording elders' memories, folk tales, and songs — a living archive now used by researchers and families alike.",
  },
  {
    year: "2026",
    title: "4,000+ youth reached",
    desc: "Today ARCA runs language classes, poetry circles, and storytelling programs across the camps, reaching thousands of young people.",
  },
];

const TEAM = [
  { name: "Nur Kamal", role: "Founder & Executive Director" },
  { name: "Yasmin Ara", role: "Program Director, Youth Education" },
  { name: "Habib Ullah", role: "Lead, Poetry & Nasheed Circles" },
  { name: "Senuwara Begum", role: "Community Outreach Coordinator" },
  { name: "Rafiq Anwar", role: "Oral History Archivist" },
  { name: "Jannat Ara", role: "Volunteer Coordinator" },
];

export default function About() {
  return (
    <div>
      <section className="relative bg-teal-950 pt-36 pb-20 sm:pt-44 sm:pb-28 overflow-hidden">
        <PetalMark className="absolute -right-20 top-10 w-72 h-72 text-white/5" />
        <div className="container-arca relative">
          <Reveal>
            <p className="eyebrow text-saffron-300 mb-4">Our Story</p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white max-w-3xl leading-tight">
              Built by the community it serves
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/75 leading-relaxed">
              ARCA was founded not by an outside organization, but by young Rohingya cultural
              advocates who refused to let displacement mean the loss of who they are.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Origin */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-arca grid gap-12 lg:grid-cols-2 items-center">
          <Reveal>
            <p className="eyebrow mb-3">How We Began</p>
            <h2 className="font-serif text-3xl font-semibold text-teal-950 mb-5">
              From a tent, a teacher, and a poem
            </h2>
            <p className="text-ink-soft/80 leading-relaxed mb-4">
              In the early years after displacement, a young teacher named Nur Kamal noticed
              something quietly painful: children in the camps could no longer recite the poems
              their grandparents knew by heart. Language classes existed, but nothing preserved
              the music, verse, and oral storytelling that had always carried Rohingya identity.
            </p>
            <p className="text-ink-soft/80 leading-relaxed mb-4">
              He began gathering a small circle of friends — poets, singers, and elders — in the
              shade beside his shelter. What started as a handful of people reciting verse from
              memory grew into a movement. Word spread between camp blocks. Elders came forward to
              teach nasheeds they hadn't sung since Rakhine. Children began asking their parents
              to teach them the old stories.
            </p>
            <p className="text-ink-soft/80 leading-relaxed">
              That circle became ARCA — an organization run by displaced Rohingya, for displaced
              Rohingya, built on the conviction that culture is not a luxury for people in
              crisis. It is often the thing that carries them through it.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <ImagePlaceholder label="Founder Nur Kamal teaching a poetry circle, 2019" palette="terracotta" aspect="aspect-[4/5]" />
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-sand-100 py-20 sm:py-28">
        <div className="container-arca grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-2xl bg-white p-9 shadow-card">
            <p className="eyebrow mb-3">Our Mission</p>
            <p className="font-serif text-xl sm:text-2xl text-teal-950 leading-relaxed">
              To preserve and revive Rohingya language, poetry, nasheed, and storytelling among
              displaced communities, and to instill cultural pride in the younger generation.
            </p>
          </Reveal>
          <Reveal delay={150} className="rounded-2xl bg-white p-9 shadow-card">
            <p className="eyebrow mb-3">Our Vision</p>
            <p className="font-serif text-xl sm:text-2xl text-teal-950 leading-relaxed">
              A generation of Rohingya youth who, wherever they end up in the world, carry their
              language and traditions with confidence rather than shame.
            </p>
          </Reveal>
        </div>
        <Reveal delay={250} className="container-arca mt-6">
          <div className="rounded-2xl border border-teal-900/10 bg-white px-7 py-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="eyebrow mb-1">Governance</p>
              <p className="font-serif text-lg font-semibold text-teal-950">
                Curious how ARCA is structured and led?
              </p>
            </div>
            <NavLink to="/constitution" className="btn-outline shrink-0">
              Read Our Constitution
            </NavLink>
          </div>
        </Reveal>
      </section>

      {/* Timeline */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-arca">
          <SectionHeading
            eyebrow="Our Journey"
            title="Milestones since 2019"
            align="center"
          />
          <div className="mt-16 relative max-w-3xl mx-auto">
            <div className="absolute left-[27px] sm:left-1/2 top-0 bottom-0 w-px bg-teal-900/15 sm:-translate-x-1/2" />
            <div className="space-y-12">
              {TIMELINE.map((item, i) => (
                <Reveal key={item.year} delay={i * 80}>
                  <div
                    className={`relative flex flex-col sm:flex-row items-start gap-6 ${
                      i % 2 === 1 ? "sm:flex-row-reverse sm:text-right" : ""
                    }`}
                  >
                    <div className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 w-14 h-14 rounded-full bg-terracotta-500 text-white flex items-center justify-center font-serif font-semibold shadow-soft z-10">
                      {item.year.slice(2)}
                    </div>
                    <div className={`sm:w-1/2 pl-20 sm:pl-0 ${i % 2 === 1 ? "sm:pr-14" : "sm:pl-14"}`}>
                      <p className="eyebrow mb-1">{item.year}</p>
                      <h3 className="font-serif text-xl font-semibold text-teal-950 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-ink-soft/80 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-teal-950 py-20 sm:py-28">
        <div className="container-arca">
          <SectionHeading
            eyebrow="Leadership"
            title="The people carrying this work forward"
            description="ARCA is led entirely by members of the community it serves."
            light
          />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member, i) => (
              <Reveal key={member.name} delay={i * 80}>
                <div className="text-center group">
                  <ImagePlaceholder
                    label={member.name}
                    palette={["teal", "terracotta", "saffron", "rose"][i % 4]}
                    aspect="aspect-square"
                    className="mx-auto max-w-[220px] transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <p className="mt-4 font-serif text-lg font-semibold text-white">{member.name}</p>
                  <p className="text-sm text-saffron-300">{member.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
