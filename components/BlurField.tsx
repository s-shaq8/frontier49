import Image from "next/image";

// Placeholder for the motion-blur nature photos. Pass `src` once the real photo exists
// and the soft colour field is replaced by the image, cropped to fill.
const PALETTES = {
  fern: ["#9fb38a", "#5f7a52", "#d9dcc4", "#c7b58f"],
  dusk: ["#b9a88a", "#7d8a6a", "#e4dccb", "#8f9e8a"],
  moss: ["#6f8566", "#a9b79a", "#3f5a3c", "#d6cfb8"],
  clay: ["#c9b08f", "#8c9a78", "#e8e1d2", "#a4876a"],
} as const;

type Props = {
  palette?: keyof typeof PALETTES;
  src?: string;
  alt?: string;
  className?: string;
};

export function BlurField({ palette = "fern", src, alt = "", className = "" }: Props) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />
      </div>
    );
  }
  const [a, b, c, d] = PALETTES[palette];
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundColor: c }}
      role="img"
      aria-label="Placeholder for a motion-blur nature photograph"
    >
      {/* Horizontally stretched blobs read as a panned, motion-blurred landscape. */}
      <div className="absolute inset-[-20%] blur-[70px] saturate-[0.85]">
        <span className="absolute left-[5%] top-[52%] h-[38%] w-[70%] rounded-full" style={{ background: b }} />
        <span className="absolute left-[40%] top-[20%] h-[30%] w-[65%] rounded-full" style={{ background: a }} />
        <span className="absolute left-[-10%] top-[10%] h-[25%] w-[55%] rounded-full" style={{ background: d, opacity: 0.8 }} />
        <span className="absolute left-[55%] top-[62%] h-[28%] w-[50%] rounded-full" style={{ background: d, opacity: 0.6 }} />
      </div>
    </div>
  );
}
