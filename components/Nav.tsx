import Link from "next/link";
import { LogoLink } from "./Logo";
import { SIGNUP_URL } from "@/lib/site";

export function Nav({ tone = "ink", overlay = false }: { tone?: "ink" | "white"; overlay?: boolean }) {
  const white = tone === "white";
  return (
    <header className={`${overlay ? "absolute inset-x-0 top-0 z-10" : ""} ${white ? "text-white" : "text-ink"}`}>
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 md:px-12">
        <LogoLink tone={tone} />
        <nav className="flex items-center gap-7 text-[0.95rem]">
          <Link href="/recap" className={white ? "opacity-80 hover:opacity-100" : "text-muted hover:text-ink"}>
            2026 Recap
          </Link>
          <a href={SIGNUP_URL} className="hidden underline decoration-1 underline-offset-[6px] sm:inline">
            Register interest
          </a>
        </nav>
      </div>
    </header>
  );
}
