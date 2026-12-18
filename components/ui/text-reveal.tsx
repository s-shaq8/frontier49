"use client";

// Adapted from Magic UI's Text Reveal (magicui.design, also on 21st.dev as @dillionverma/text-reveal), MIT.
// Restyled: Fraunces, ink on paper, optional emphasised words. Reduced motion shows the text fully inked.
import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

export function TextReveal({ text, emphasis = [], className = "" }: { text: string; emphasis?: string[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.85"] });
  const words = text.split(" ");
  const em = new Set(emphasis);

  return (
    <div ref={ref} className={`relative ${reduce ? "" : "h-[180vh]"} ${className}`}>
      <div className={`${reduce ? "" : "sticky top-0 flex h-[100svh] items-center"}`}>
        <p className="f-serif flex flex-wrap text-[clamp(2rem,4.6vw,4.4rem)] leading-[1.12] text-ink">
          {words.map((w, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            const clean = w.replace(/[.,]/g, "");
            return (
              <Word key={i} progress={scrollYProgress} range={[start, end]} still={!!reduce} em={em.has(clean)}>
                {w}
              </Word>
            );
          })}
        </p>
      </div>
    </div>
  );
}

function Word({ children, progress, range, still, em }: { children: ReactNode; progress: MotionValue<number>; range: [number, number]; still: boolean; em: boolean }) {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <span className="relative mr-[0.24em]">
      <span className="absolute text-ink/[0.12]">{children}</span>
      <motion.span style={{ opacity: still ? 1 : opacity }} className={em ? "italic text-[#2f5d34]" : ""}>
        {children}
      </motion.span>
    </span>
  );
}
