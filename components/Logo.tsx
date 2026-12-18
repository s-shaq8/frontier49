import Link from "next/link";
import { Clover } from "./Clover";

/*
 * Lockup measured from frontier49-wordmark-black.png (Sakit's Canva lockup), in em of the live text.
 * At Fraunces opsz 60 the cap height is 0.72em.
 *   clover: 0.99em tall (1.375x cap), 0.841em wide; stem drops 0.138em below the baseline
 *   clover -> F ink gap 0.28em (margin 0.237em + F's 0.043em sidebearing)
 *   text: Fraunces 500, opsz 60, SOFT 100 (same as headings); tracking -0.063em, word space -0.003em
 * Matches the PNG to within about 0.2% on clover size, gaps, cap height and total width.
 */
export function Lockup({ short = false, className = "" }: { short?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-baseline whitespace-nowrap leading-none ${className}`}>
      <Clover
        className="inline-block shrink-0 self-baseline"
        style={{ height: "0.99em", width: "0.841em", marginRight: "0.237em", transform: "translateY(0.138em)" }}
      />
      <span className="f-lockup">{short ? "49" : "Frontier 49"}</span>
    </span>
  );
}

export function LogoLink({ className = "text-[1.3rem]" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Frontier 49 home" className={className}>
      <Lockup />
    </Link>
  );
}
