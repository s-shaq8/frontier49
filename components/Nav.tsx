import Link from "next/link";
import { Logo } from "./Logo";
import { SIGNUP_URL } from "@/lib/site";

export function Nav() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 md:px-10">
      <Logo />
      <nav className="flex items-center gap-6 text-[0.95rem]">
        <Link href="/recap" className="text-muted transition-colors hover:text-ink">
          2026 Recap
        </Link>
        <a href={SIGNUP_URL} className="hidden text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink sm:inline">
          Get updates
        </a>
      </nav>
    </header>
  );
}
