"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LogoLink } from "./Logo";
import { JOIN_URL, NEW_TAB } from "@/lib/site";

const LINKS = [
  { href: "/#competition", label: "Competition" },
  { href: "/#team", label: "Team" },
  { href: "/#story", label: "Our story" },
  { href: "/recap", label: "2026 Recap" },
];

// Fixed pill nav. Slides away on scroll down, returns on scroll up, always shown near the top.
export function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const last = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    last.current = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      const dy = y - last.current;
      setScrolled(y > 24);
      if (y < 120) setHidden(false);
      else if (dy > 6) setHidden(true);
      else if (dy < -6) setHidden(false);
      if (Math.abs(dy) > 6) last.current = y;
      ticking.current = false;
    };
    const onScroll = () => {
      if (!ticking.current) {
        ticking.current = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:pt-5 ${
        hidden ? "-translate-y-[130%]" : "translate-y-0"
      }`}
      onFocusCapture={() => setHidden(false)}
    >
      <nav
        aria-label="Main"
        className={`flex w-full max-w-[880px] items-center justify-between gap-4 rounded-full border py-1.5 pl-5 pr-1.5 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-line bg-white/85 shadow-[0_8px_30px_-12px_rgba(22,22,20,0.18)]"
            : "border-transparent bg-white/60"
        }`}
      >
        <LogoLink className="shrink-0 text-[1.3rem] text-ink md:text-[1.42rem]" />
        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="rounded-full px-3.5 py-2 text-[0.9rem] text-ink/65 transition-colors hover:bg-mist hover:text-ink"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          <Link
            href="/recap"
            className="rounded-full px-3 py-2 text-[0.88rem] text-ink/65 transition-colors hover:text-ink md:hidden"
          >
            Recap
          </Link>
          <a
            href={JOIN_URL}
            {...NEW_TAB}
            className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-ink py-2.5 pl-4 pr-3.5 text-[0.88rem] font-medium text-paper transition-colors hover:bg-ink/85"
          >
            Join the team
            <span aria-hidden className="mono text-[0.8rem] text-paper/60 transition-transform group-hover:translate-x-0.5">
              -&gt;
            </span>
          </a>
        </div>
      </nav>
    </header>
  );
}
