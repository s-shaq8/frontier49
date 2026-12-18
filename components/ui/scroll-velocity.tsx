"use client";

// Adapted from Magic UI's Scroll Based Velocity (magicui.design), MIT. A row that drifts on its own and
// speeds up / flips direction with scroll velocity. Pauses off-screen; static under reduced motion.
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

export function VelocityRow({ children, baseVelocity = 3, direction = 1, className = "" }: { children: ReactNode; baseVelocity?: number; direction?: 1 | -1; className?: string }) {
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, (v) => Math.sign(v) * Math.min(5, (Math.abs(v) / 1000) * 5));

  const container = useRef<HTMLDivElement>(null);
  const block = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(3);
  const baseX = useMotionValue(0);
  const unit = useMotionValue(0);
  const dir = useRef<number>(direction);
  const inView = useRef(true);
  const reduce = useRef(false);

  useEffect(() => {
    const c = container.current, b = block.current;
    if (!c || !b) return;
    const size = () => {
      unit.set(b.scrollWidth);
      setCopies(Math.max(3, Math.ceil(c.offsetWidth / Math.max(1, b.scrollWidth)) + 2));
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(c);
    ro.observe(b);
    const io = new IntersectionObserver(([e]) => (inView.current = e.isIntersecting));
    io.observe(c);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduce.current = mq.matches;
    const onMq = () => (reduce.current = mq.matches);
    mq.addEventListener("change", onMq);
    return () => { ro.disconnect(); io.disconnect(); mq.removeEventListener("change", onMq); };
  }, [unit]);

  const x = useTransform([baseX, unit], ([v, w]) => `${-wrap(0, Number(w) || 1, Number(v) || 0)}px`);

  useAnimationFrame((_, delta) => {
    if (!inView.current || reduce.current) return;
    const w = unit.get();
    if (w <= 0) return;
    const f = factor.get();
    if (Math.abs(f) > 0.1) dir.current = direction * Math.sign(f);
    baseX.set(baseX.get() + dir.current * ((w * baseVelocity) / 100) * (1 + Math.min(5, Math.abs(f))) * (delta / 1000));
  });

  return (
    <div ref={container} className={`w-full overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div className="inline-flex items-center will-change-transform select-none" style={{ x }}>
        {Array.from({ length: copies }).map((_, i) => (
          <div key={i} ref={i === 0 ? block : null} aria-hidden={i !== 0} className="inline-flex shrink-0 items-center">
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
