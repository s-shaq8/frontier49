"use client";

// Full-bleed photo that opens from a framed card to edge-to-edge as it scrolls through the viewport
// (clip-path inset + slow zoom out). Same idea as the "mask reveal" components on 21st.dev, built here.
import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export function PhotoReveal({ src, children, className = "", position = "center" }: { src: string; children?: ReactNode; className?: string; position?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const inset = useTransform(scrollYProgress, [0, 1], [9, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const clip = useTransform([inset, radius], ([i, r]) => `inset(${i}% ${Number(i) * 0.9}% round ${r}px)`);
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div className="grain absolute inset-0 overflow-hidden" style={reduce ? undefined : { clipPath: clip }}>
        <motion.div className="absolute inset-0" style={reduce ? undefined : { scale }}>
          <Image src={src} alt="" fill sizes="100vw" className="object-cover" style={{ objectPosition: position }} />
        </motion.div>
      </motion.div>
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
