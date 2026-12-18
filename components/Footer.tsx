import Link from "next/link";
import { Lockup } from "./Logo";
import { Parallel } from "./Parallel";
import { SIGNUP_URL } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mx-auto max-w-[1400px] px-6 pb-10 pt-24 md:px-12">
      <div className="flex flex-col justify-between gap-14 md:flex-row md:items-end">
        <Link href="/" aria-label="Frontier 49 home" className="text-[clamp(4rem,10vw,8rem)] text-ink">
          <Lockup short />
        </Link>
        <ul className="flex flex-wrap gap-x-8 gap-y-2 text-[0.95rem] text-muted">
          <li><Link href="/recap" className="hover:text-ink">2026 Recap</Link></li>
          <li><a href={SIGNUP_URL} className="hover:text-ink">Register interest</a></li>
        </ul>
      </div>
      <div className="mt-14">
        <Parallel left={`© ${new Date().getFullYear()} Frontier 49`} right="49°N · British Columbia" />
      </div>
      <p className="mt-4 text-[0.85rem] text-muted">Formerly the Surrey AI Youth Summit.</p>
    </footer>
  );
}
