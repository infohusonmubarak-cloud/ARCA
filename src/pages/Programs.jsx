import { NavLink } from "react-router-dom";
import Reveal from "../components/Reveal";
import ImagePlaceholder from "../components/ImagePlaceholder";
import { PetalMark } from "../components/Motif";

const PROGRAMS = [
  {
    title: "Cultural Events & Festivals",
    palette: "terracotta",
    photo: "Seasonal cultural festival gathering",
    desc:
      "Seasonal festivals bring entire camp blocks together for a day of traditional dress, food, music, and dance — a rare, joyful reclaiming of communal life.",
    points: [
      "Quarterly camp-wide festivals",
      "Traditional dress and craft showcases",
      "Live folk music and dance performances",
    ],
  },
  {
    title: "Poetry & Nasheed Workshops",
    palette: "teal",
    photo: "Weekly nasheed circle",
    desc:
      "Weekly circles where elders teach devotional song and classical verse to younger participants, keeping centuries of oral art alive and evolving.",
    points: [
      "Weekly evening circles in 9 camp sectors",
      "Elder-led verse and nasheed instruction",
      "Original youth poetry showcases",
    ],
  },
  {
    title: "Language & Heritage Classes",
    palette: "saffron",
    photo: "Rohingya language classroom",
    desc:
      "Structured classes teaching children to read, write, and speak Rohingya fluently, alongside lessons on regional history and folk traditions.",
    points: [
      "Age-grouped literacy classes",
      "History and folklore curriculum",
      "Take-home learning materials",
    ],
  },
  {
    title: "Youth Mentorship & Storytelling Circles",
    palette: "rose",
    photo: "Youth storytelling circle",
    desc:
      "Older community members mentor teenagers through storytelling, helping them find pride and voice through the oral traditions of their people.",
    points: [
      "One-on-one and small-group mentorship",
      "Recorded storytelling sessions",
      "Leadership pathway for program graduates",
    ],
  },
];

export default function Programs() {
  return (
    <div>
      <section className="relative bg-teal-950 pt-36 pb-20 sm:pt-44 sm:pb-24 overflow-hidden">
        <PetalMark className="absolute -left-16 -bottom-10 w-64 h-64 text-white/5" />
        <div className="container-arca relative">
          <Reveal>
            <p className="eyebrow text-saffron-300 mb-4">Our Programs</p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white max-w-3xl leading-tight">
              Four programs, one purpose: a culture that lives on
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/75 leading-relaxed">
              Each program meets a different need — but all of them exist to make sure Rohingya
              heritage is not just remembered, but actively lived by the next generation.
            </p>
          </Reveal>
        </div>
      </section>

      {PROGRAMS.map((p, i) => (
        <section key={p.title} className={i % 2 === 0 ? "bg-white" : "bg-sand-100"}>
          <div className="container-arca py-16 sm:py-24 grid gap-12 lg:grid-cols-2 items-center">
            <Reveal className={i % 2 === 1 ? "lg:order-2" : ""}>
              <ImagePlaceholder label={p.photo} palette={p.palette} aspect="aspect-[4/3]" />
            </Reveal>
            <Reveal delay={150} className={i % 2 === 1 ? "lg:order-1" : ""}>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-teal-950 mb-4">
                {p.title}
              </h2>
              <p className="text-ink-soft/80 leading-relaxed mb-6">{p.desc}</p>
              <ul className="space-y-3">
                {p.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-ink-soft/85">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-terracotta-500 shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="bg-teal-900 py-20 sm:py-24">
        <div className="container-arca text-center">
          <Reveal>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-4">
              Want to bring one of these programs to your community?
            </h2>
            <p className="text-white/75 max-w-xl mx-auto mb-8">
              We partner with camp leaders, families, and organizations to expand these programs
              wherever they're needed most.
            </p>
            <NavLink to="/get-involved" className="btn-primary">
              Get Involved
            </NavLink>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
