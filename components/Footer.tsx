import Link from "next/link";
import { Lockup } from "./Logo";
import { SIGNUP_URL } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mx-auto max-w-[1280px] px-6 pb-10 pt-28 md:px-10">
      <div className="flex flex-col justify-between gap-12 md:flex-row md:items-end">
        <Link href="/" aria-label="Frontier 49 home" className="text-[clamp(3.5rem,8vw,6.5rem)] text-ink">
          <Lockup short />
        </Link>
        <ul className="flex flex-wrap gap-x-8 gap-y-2 text-[0.95rem] text-muted">
          <li><Link href="/recap" className="hover:text-ink">2026 Recap</Link></li>
          <li><a href={SIGNUP_URL} className="hover:text-ink">Register interest</a></li>
        </ul>
      </div>
      <div className="mono mt-14 flex flex-col gap-2 border-t border-line pt-5 text-[0.72rem] uppercase tracking-[0.08em] text-muted sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} Frontier 49 · Formerly the Surrey AI Youth Summit</span>
        <span>49°00′N · British Columbia</span>
      </div>
    </footer>
  );
}
