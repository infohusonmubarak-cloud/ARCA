import { useEffect, useState } from "react";
import { PetalMark } from "./Motif";

const TESTIMONIALS = [
  {
    quote:
      "When our children recite the old poems now, I hear my grandmother's voice again. ARCA gave us back something we thought exile had taken forever.",
    name: "Rashida Begum",
    role: "Community Elder, Camp 8W",
  },
  {
    quote:
      "The nasheed workshops are the one evening each week where we are not refugees — we are simply Rohingya, singing the songs of our people.",
    name: "Mohammed Yasin",
    role: "Youth Program Participant",
  },
  {
    quote:
      "ARCA's storytelling circles document oral history that exists nowhere else. This is cultural preservation work of real scholarly importance.",
    name: "Dr. Anwar Hussain",
    role: "Researcher, Regional Heritage Studies",
  },
  {
    quote:
      "My daughter used to say she was ashamed of our language. Now she teaches it to the younger girls in our block. That is what pride sounds like.",
    name: "Fatima Khatun",
    role: "Parent & Volunteer",
  },
];

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => clearInterval(id);
  }, []);

  const t = TESTIMONIALS[index];

  return (
    <div className="relative max-w-3xl mx-auto text-center">
      <PetalMark className="w-14 h-14 mx-auto text-saffron-400/80 mb-6" />
      <div key={index} className="animate-fadeUp">
        <p className="font-serif text-xl sm:text-2xl leading-relaxed text-white">
          &ldquo;{t.quote}&rdquo;
        </p>
        <p className="mt-6 text-sm font-semibold text-saffron-300">{t.name}</p>
        <p className="text-xs text-white/60 uppercase tracking-wider">{t.role}</p>
      </div>

      <div className="flex items-center justify-center gap-2 mt-8">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            aria-label={`Show testimonial ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === index ? "w-8 bg-saffron-400" : "w-2 bg-white/30 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
