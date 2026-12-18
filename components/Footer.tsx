import Link from "next/link";
import { Logo } from "./Logo";
import { SIGNUP_URL } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-10">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-[0.95rem] leading-relaxed text-muted">
            BC&rsquo;s AI competition for grades 8&ndash;12. Formerly the Surrey AI Youth Summit.
          </p>
        </div>
        <div className="space-y-2 text-[0.95rem]">
          <p className="text-muted">Competition</p>
          <ul className="space-y-1.5">
            <li><Link href="/#about" className="hover:underline underline-offset-4">About</Link></li>
            <li><Link href="/#how-it-works" className="hover:underline underline-offset-4">How it works</Link></li>
            <li><Link href="/recap" className="hover:underline underline-offset-4">2026 Recap</Link></li>
          </ul>
        </div>
        <div className="space-y-2 text-[0.95rem]">
          <p className="text-muted">Stay in the loop</p>
          <ul className="space-y-1.5">
            <li><a href={SIGNUP_URL} className="hover:underline underline-offset-4">Register interest</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 pb-10 text-sm text-muted md:flex-row md:justify-between md:px-10">
        <p>&copy; {new Date().getFullYear()} Frontier 49</p>
        <p>Made in British Columbia</p>
      </div>
    </footer>
  );
}
