import Link from "next/link";

// Swap these for the real files once they're in /public/brand.
const CLOVER = {
  ink: "/brand/clover-placeholder-black.svg",
  white: "/brand/clover-placeholder-white.svg",
};

/*
 * Lockup geometry, from Sakit's Canva lockup. Fraunces cap height = 0.70em.
 *   clover height = 1.3 x cap height          = 0.91em
 *   clover drops below baseline (stem)          = 0.175em, so its top sits just above the cap line
 *   gap to the F = 0.45 x clover width          = 0.41em (clover is ~square)
 * Everything is in em, so the lockup scales with font-size.
 */
type LockupProps = {
  tone?: "ink" | "white";
  short?: boolean; // clover + "49"
  className?: string;
};

export function Lockup({ tone = "ink", short = false, className = "" }: LockupProps) {
  return (
    <span className={`inline-block whitespace-nowrap leading-none ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={CLOVER[tone]}
        alt=""
        className="inline-block"
        style={{ height: "0.91em", width: "auto", marginRight: "0.41em", verticalAlign: "-0.175em" }}
      />
      <span className="f-serif" style={{ textWrap: "nowrap" }}>{short ? "49" : "Frontier 49"}</span>
    </span>
  );
}

export function LogoLink({ tone = "ink" }: { tone?: "ink" | "white" }) {
  return (
    <Link href="/" aria-label="Frontier 49 home" className="text-[1.45rem]">
      <Lockup tone={tone} />
    </Link>
  );
}
