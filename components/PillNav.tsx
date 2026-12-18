import Link from "next/link";
import { LogoLink } from "./Logo";
import { SIGNUP_URL } from "@/lib/site";

export function PillNav() {
  return (
    <nav
      aria-label="Main"
      className="flex w-[min(620px,calc(100%-1.5rem))] items-center justify-between gap-3 rounded-full bg-white py-2 pl-4 sm:pl-5 pr-2 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.04)]"
    >
      <LogoLink className="text-[1.2rem] text-ink" />
      <div className="flex items-center gap-4">
        <Link href="/recap" className="whitespace-nowrap text-[0.9rem] text-muted transition-colors hover:text-ink">
          <span className="hidden sm:inline">2026 </span>Recap
        </Link>
        <a
          href={SIGNUP_URL}
          className="whitespace-nowrap rounded-full bg-ink px-4 py-2 text-[0.88rem] font-medium text-paper transition-opacity hover:opacity-85"
        >
          Register<span className="hidden sm:inline"> interest</span>
        </a>
      </div>
    </nav>
  );
}
