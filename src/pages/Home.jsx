import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import ImagePlaceholder from "../components/ImagePlaceholder";
import StatCounter from "../components/StatCounter";
import TestimonialCarousel from "../components/TestimonialCarousel";
import NewsletterForm from "../components/NewsletterForm";
import { DiamondLattice, PetalMark, Sunburst } from "../components/Motif";
import heroCover from "../assets/hero-cover.jpg";

const HERO_SLIDES = [
  { label: "ARCA cultural gathering, Cox's Bazar", image: heroCover },
  { label: "Nasheed circle at dusk", palette: "terracotta" },
  { label: "Youth storytelling workshop", palette: "saffron" },
];

const WHAT_WE_DO = [
  {
    title: "Cultural Preservation",
    desc: "Recording oral histories, folk songs, and traditions before they fade from living memory.",
    palette: "teal",
  },
  {
    title: "Poetry & Nasheed",
    desc: "Weekly circles where verse and devotional song keep the Rohingya voice alive.",
    palette: "terracotta",
  },
  {
    title: "Youth Education",
    desc: "Language classes and mentorship so children inherit their heritage, not just survive it.",
    palette: "saffron",
  },
  {
    title: "Community Events",
    desc: "Festivals and gatherings that turn a camp, for one evening, back into a homeland.",
    palette: "rose",
  },
];

export default function Home() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      {/* HERO */}
      <section className="relative h-[92vh] min-h-[640px] w-full overflow-hidden flex items-end">
        {HERO_SLIDES.map((s, i) => (
          <div
            key={s.label}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ${
              i === slide ? "opacity-100" : "opacity-0"
            }`}
          >
            {s.image ? (
              <img
                src={s.image}
                alt={s.label}
                className="h-full w-full object-cover"
              />
            ) : (
              <ImagePlaceholder label={s.label} palette={s.palette} aspect="aspect-auto" className="h-full w-full rounded-none" />
            )}
          </div>
        ))}
        {/* Directional gradient for bottom-anchored text, plus a uniform wash so
            busy real photos still meet contrast requirements behind the copy. */}
        <div className="absolute inset-0 bg-gradient-to-t from-teal-950 via-teal-950/60 to-teal-950/20" />
        <div className="absolute inset-0 bg-teal-950/35" />

        <div className="container-arca relative pb-20 sm:pb-28 text-white">
          <Reveal>
            <p className="eyebrow text-saffron-300 mb-5">Arakan Rohingya Cultural Association</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] max-w-4xl">
              Reviving the Soul of a People Through Culture
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-lg text-white/85 leading-relaxed">
              In the camps of Cox's Bazar, we keep Rohingya language, poetry, and song alive —
              so a displaced generation grows up rooted, not erased.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap gap-4">
              <NavLink to="/donate" className="btn-primary">
                Donate
              </NavLink>
              <NavLink to="/about" className="btn-secondary">
                Learn Our Story
              </NavLink>
            </div>
          </Reveal>
        </div>

        <div className="absolute bottom-6 right-6 sm:right-12 flex gap-2">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              aria-label={`Show slide ${i + 1}`}
              onClick={() => setSlide(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === slide ? "w-8 bg-saffron-400" : "w-4 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </section>

      {/* MISSION STRIP */}
      <section className="relative bg-sand-50 py-20 sm:py-28">
        <div className="container-arca">
          <Reveal className="mx-auto max-w-3xl text-center">
            <PetalMark className="w-10 h-10 mx-auto text-terracotta-500 mb-6" />
            <h2 className="font-serif text-2xl sm:text-3xl font-medium leading-relaxed text-teal-950">
              ARCA exists so that exile does not mean erasure — preserving Rohingya language,
              poetry, and song, and handing them, intact and alive, to the next generation.
            </h2>
          </Reveal>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="relative bg-white py-20 sm:py-28">
        <div className="container-arca">
          <SectionHeading
            eyebrow="What We Do"
            title="Four ways we keep culture alive in exile"
            description="Every program grows from the same idea: a people who remember their songs and stories cannot be fully displaced."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHAT_WE_DO.map((item, i) => (
              <Reveal key={item.title} delay={i * 100}>
                <div className="group h-full rounded-2xl border border-teal-900/10 bg-sand-50 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card hover:border-transparent">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
                      {
                        teal: "bg-teal-800",
                        terracotta: "bg-terracotta-500",
                        saffron: "bg-saffron-400",
                        rose: "bg-rose-500",
                      }[item.palette]
                    }`}
                  >
                    <Sunburst className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-teal-950 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-soft/80 leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED STORY */}
      <section className="relative bg-sand-100 py-20 sm:py-28">
        <div className="container-arca grid gap-12 lg:grid-cols-2 items-center">
          <Reveal>
            <ImagePlaceholder label="Spring Poetry Festival, 2026" palette="rose" aspect="aspect-[4/5]" />
          </Reveal>
          <Reveal delay={150}>
            <p className="eyebrow mb-3">Featured Story</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-teal-950 leading-tight">
              Three hundred voices, one language, one evening
            </h2>
            <p className="mt-5 text-ink-soft/80 leading-relaxed">
              This spring, families across four camp blocks gathered for ARCA's annual Poetry
              Festival — an evening of verse passed down through generations, performed by
              children who had never before spoken it aloud in public. Elders wept. Teenagers who
              call themselves "too modern" for old songs asked to learn more.
            </p>
            <p className="mt-4 text-ink-soft/80 leading-relaxed">
              It was, for one night, not a settlement of tents but a gathering of a people who
              still know exactly who they are.
            </p>
            <NavLink to="/gallery" className="mt-6 inline-flex items-center gap-2 text-teal-800 font-semibold link-underline">
              Read more stories →
            </NavLink>
          </Reveal>
        </div>
      </section>

      {/* IMPACT STATS */}
      <section className="relative bg-teal-900 py-20 sm:py-24 overflow-hidden">
        <DiamondLattice className="absolute top-0 left-0 w-full h-8 text-saffron-400/40" />
        <div className="container-arca relative grid grid-cols-2 md:grid-cols-4 gap-10">
          <StatCounter value={120} suffix="+" label="Cultural Events Held" />
          <StatCounter value={4300} suffix="+" label="Youth Engaged" />
          <StatCounter value={9} label="Camps Reached" />
          <StatCounter value={65} suffix="+" label="Elders Recorded" />
        </div>
        <DiamondLattice className="absolute bottom-0 left-0 w-full h-8 text-saffron-400/40 rotate-180" />
      </section>

      {/* TESTIMONIALS */}
      <section className="relative bg-teal-950 py-20 sm:py-28">
        <div className="container-arca">
          <TestimonialCarousel />
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="relative bg-white py-20 sm:py-24">
        <div className="container-arca">
          <Reveal className="rounded-3xl bg-gradient-to-br from-terracotta-500 to-rose-600 px-8 py-14 sm:px-16 sm:py-16 text-center overflow-hidden relative">
            <PetalMark className="absolute -top-10 -left-10 w-40 h-40 text-white/10" />
            <PetalMark className="absolute -bottom-10 -right-10 w-40 h-40 text-white/10" />
            <h2 className="relative font-serif text-2xl sm:text-3xl font-semibold text-white">
              Stay close to our community's stories
            </h2>
            <p className="relative mt-3 text-white/85 max-w-lg mx-auto">
              Occasional updates on events, poems, and the young people whose culture you help
              keep alive.
            </p>
            <div className="relative mt-7 flex justify-center">
              <NewsletterForm variant="dark" />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
