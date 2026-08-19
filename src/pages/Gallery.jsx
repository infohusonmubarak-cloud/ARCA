import { useEffect, useState } from "react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import ImagePlaceholder from "../components/ImagePlaceholder";

const PALETTES = ["teal", "terracotta", "saffron", "rose"];

const PHOTOS = [
  { label: "Spring Poetry Festival, main stage", tall: true },
  { label: "Elder teaching nasheed to children" },
  { label: "Traditional dress showcase" },
  { label: "Youth literacy classroom" },
  { label: "Community iftar gathering", tall: true },
  { label: "Storytelling circle at dusk" },
  { label: "Handwritten poetry archive" },
  { label: "Folk music performance" },
  { label: "Girls' reading group" },
  { label: "Camp-wide cultural day" },
  { label: "Oral history recording session", tall: true },
  { label: "Children's art from heritage class" },
];

const STORIES = [
  {
    title: "The last nasheed my grandmother taught me",
    excerpt:
      "Before she passed, Rashida's grandmother taught her a single devotional song. Today, Rashida teaches it to forty children every Friday evening.",
    palette: "rose",
  },
  {
    title: "Rebuilding a language, one classroom at a time",
    excerpt:
      "How a volunteer-run literacy program became the primary place Rohingya children learn to read their own language.",
    palette: "teal",
  },
  {
    title: "What the archive remembers",
    excerpt:
      "Inside ARCA's growing oral history project — and why researchers now call it one of the only living records of pre-displacement Rohingya life.",
    palette: "saffron",
  },
];

export default function Gallery() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div>
      <section className="relative bg-teal-950 pt-36 pb-16 sm:pt-44 sm:pb-20">
        <div className="container-arca">
          <Reveal>
            <p className="eyebrow text-saffron-300 mb-4">Gallery &amp; Stories</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
              Moments from a culture in bloom
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-arca">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
            {PHOTOS.map((photo, i) => (
              <Reveal key={photo.label} delay={(i % 6) * 60} className="mb-5 break-inside-avoid">
                <button
                  onClick={() => setActive(photo)}
                  className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-500 rounded-2xl"
                >
                  <ImagePlaceholder
                    label={photo.label}
                    palette={PALETTES[i % PALETTES.length]}
                    aspect={photo.tall ? "aspect-[3/4]" : "aspect-[4/3]"}
                    className="transition-transform duration-500 hover:scale-[1.02] cursor-zoom-in"
                  />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.label}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-teal-950/95 backdrop-blur-sm p-6"
          onClick={() => setActive(null)}
        >
          <button
            aria-label="Close"
            className="absolute top-6 right-6 w-10 h-10 rounded-full border border-white/30 text-white flex items-center justify-center hover:bg-white/10"
            onClick={() => setActive(null)}
          >
            ✕
          </button>
          <div className="max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
            <ImagePlaceholder label={active.label} palette="teal" aspect="aspect-[4/3]" className="w-full" />
            <p className="mt-4 text-center text-white/80 text-sm">{active.label}</p>
          </div>
        </div>
      )}

      <section className="bg-sand-100 py-20 sm:py-28">
        <div className="container-arca">
          <SectionHeading
            eyebrow="Featured Stories"
            title="Long-form stories from our community"
            description="Deeper looks into the people and moments behind our programs."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {STORIES.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <article className="group cursor-pointer h-full flex flex-col rounded-2xl bg-white overflow-hidden shadow-card transition-transform duration-300 hover:-translate-y-1.5">
                  <ImagePlaceholder label={s.title} palette={s.palette} aspect="aspect-[16/10]" className="rounded-none" />
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-serif text-lg font-semibold text-teal-950 mb-2 group-hover:text-terracotta-600 transition">
                      {s.title}
                    </h3>
                    <p className="text-sm text-ink-soft/80 leading-relaxed flex-1">{s.excerpt}</p>
                    <span className="mt-4 text-sm font-semibold text-teal-800 link-underline w-fit">
                      Read the story →
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
