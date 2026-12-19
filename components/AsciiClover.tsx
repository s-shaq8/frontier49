"use client";

import { useEffect, useRef } from "react";
import { ASCII_CLOVER } from "@/lib/ascii-clover";

// The clover in 4s and 9s. A few digits flip at a time so it feels alive; still for reduced motion.
export function AsciiClover({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const chars = ASCII_CLOVER.split("");
    const digits = chars.map((c, i) => (c === "4" || c === "9" ? i : -1)).filter((i) => i >= 0);
    const id = window.setInterval(() => {
      for (let k = 0; k < 14; k++) {
        const i = digits[Math.floor(Math.random() * digits.length)];
        chars[i] = chars[i] === "4" ? "9" : "4";
      }
      el.textContent = chars.join("");
    }, 140);
    return () => window.clearInterval(id);
  }, []);

  return (
    <pre ref={ref} aria-hidden className={`mono select-none leading-[1.15] ${className}`}>
      {ASCII_CLOVER}
    </pre>
  );
}
