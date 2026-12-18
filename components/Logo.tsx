import Link from "next/link";
import { Clover } from "./Clover";

/*
 * Lockup rebuilt from frontier49-wordmark-black.png (measured in em; Fraunces cap = 0.70em):
 *   clover: 0.96em tall (≈1.37× cap), 0.814em wide; stem drops 0.13em below the baseline
 *   clover → F ink gap 0.272em  (margin 0.24em + F's 0.032em sidebearing)
 *   text: Fraunces wght 500, opsz 144, SOFT 50; tracking -0.01em; tight word space before 49
 */
export function Lockup({ short = false, className = "" }: { short?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-baseline whitespace-nowrap leading-none ${className}`}>
      <Clover
        className="inline-block shrink-0 self-baseline"
        style={{ height: "0.96em", width: "0.814em", marginRight: "0.24em", transform: "translateY(0.13em)" }}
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
