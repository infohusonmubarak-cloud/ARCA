import { PetalMark, DiamondLattice } from "./Motif";

// Editorial placeholder used until ARCA supplies real event photography.
// Designed to look intentional (not like a broken image), and to clearly
// mark what photo belongs here so content can be swapped in easily —
// look for `data-photo-slot` in the rendered HTML.

const PALETTES = {
  teal: "from-teal-700 via-teal-800 to-teal-900",
  terracotta: "from-terracotta-500 via-terracotta-600 to-terracotta-800",
  saffron: "from-saffron-400 via-terracotta-500 to-rose-700",
  rose: "from-rose-500 via-rose-700 to-teal-900",
};

export default function ImagePlaceholder({
  label,
  palette = "teal",
  className = "",
  aspect = "aspect-[4/3]",
}) {
  return (
    <div
      data-photo-slot={label}
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${PALETTES[palette]} ${aspect} ${className}`}
    >
      <div className="absolute inset-0 bg-grain mix-blend-overlay opacity-40" />
      <DiamondLattice className="absolute top-0 left-0 w-full h-6 text-white/30" />
      <DiamondLattice className="absolute bottom-0 left-0 w-full h-6 text-white/30 rotate-180" />
      <PetalMark className="absolute -right-6 -bottom-6 w-28 h-28 text-white/10" />
      <PetalMark className="absolute -left-8 -top-8 w-24 h-24 text-white/10" />
      <div className="absolute inset-0 flex items-end p-4">
        <p className="text-[11px] font-medium uppercase tracking-wider text-white/80 bg-black/20 backdrop-blur-sm px-2.5 py-1 rounded-md">
          {label}
        </p>
      </div>
    </div>
  );
}
