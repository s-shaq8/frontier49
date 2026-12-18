import Link from "next/link";

// Clover mark + "Frontier 49" set in Fraunces, mirroring the Canva lockup.
// Swap to /brand/clover.svg once the real file is in /public.
export const CLOVER_SRC = "/brand/clover-placeholder.svg";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2 text-ink" aria-label="Frontier 49 home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={CLOVER_SRC} alt="" className="h-6 w-6" />
      <span
        className="font-serif text-[1.35rem] leading-none tracking-display"
        style={{ fontVariationSettings: '"opsz" 72', fontWeight: 500 }}
      >
        Frontier 49
      </span>
    </Link>
  );
}
