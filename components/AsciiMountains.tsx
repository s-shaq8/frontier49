"use client";

import { useEffect, useRef } from "react";

/*
 * Interactive ASCII mountain range for the footer.
 *
 * Perf: the static range is drawn once to an offscreen canvas. Each frame blits it and redraws only the
 * cells inside a box around the pointer, so cost is constant no matter how wide the screen is. The rAF
 * loop runs only while there's ripple energy left, then stops. Touch: a tap or drag sends a ripple;
 * `touch-action: pan-y` keeps vertical scrolling. Reduced motion: no ripple or animation, cells near the
 * pointer just light up.
 */

const RAMP = " .·:-=+*#%@";
const LAYERS = [
  { fill: [" ", ".", " ", "·", " "], color: [200, 199, 191] }, // far
  { fill: [":", ".", " ", ".", "·"], color: [150, 149, 140] }, // mid
  { fill: [":", "-", ":", "=", "."], color: [96, 96, 88] }, // near
];
const HOT = [47, 93, 52]; // moss green, from the photos
const INK = [22, 22, 20];

type Cell = { ch: string; layer: number } | null;

function hash(a: number, b: number) {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

// Each layer is the max of a row of cone-shaped peaks, placed by a seeded hash so the range is the same
// every load. Positions are in css px, so peaks keep their shape on any screen width.
function layerHeights(cols: number, charW: number, rows: number, layer: number) {
  const spec = [
    { gap: 150, min: 0.62, max: 0.98, slope: 0.62, seed: 11 },
    { gap: 120, min: 0.38, max: 0.7, slope: 0.7, seed: 37 },
    { gap: 95, min: 0.14, max: 0.36, slope: 0.8, seed: 71 },
  ][layer];
  const peaks: { x: number; h: number; s: number }[] = [];
  const W = cols * charW;
  for (let i = -1, x = -spec.gap * 0.5; x < W + spec.gap; i++) {
    const j = hash(i, spec.seed);
    peaks.push({ x, h: rows * (spec.min + (spec.max - spec.min) * hash(spec.seed, i)), s: spec.slope * (0.75 + j * 0.5) });
    x += spec.gap * (0.6 + hash(i * 3, spec.seed) * 0.9);
  }
  const out = new Array(cols + 2);
  for (let c = -1; c <= cols; c++) {
    const x = c * charW;
    let h = 0;
    for (const p of peaks) h = Math.max(h, p.h - (Math.abs(x - p.x) / charW) * p.s);
    out[c + 1] = h + Math.sin(c * 0.7 + layer) * 0.25;
  }
  return out as number[];
}

function buildGrid(cols: number, rows: number, charW: number) {
  const H = [0, 1, 2].map((l) => layerHeights(cols, charW, rows, l));
  const top = H.map((hs) => hs.map((h) => Math.floor(h)));
  const grid: Cell[] = new Array(cols * rows).fill(null);
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const e = rows - r - 1; // elevation, 0 = bottom row
      let layer = -1;
      for (let l = 2; l >= 0; l--) if (e <= top[l][c + 1]) { layer = l; break; }
      if (layer < 0) continue;
      const t = top[layer];
      const here = t[c + 1], left = t[c], right = t[c + 2];
      let ch: string;
      if (e === here) {
        if (left < here && right < here) ch = "^";
        else if (right > here) ch = "/";
        else if (left > here) ch = "\\";
        else ch = "_";
      } else if (e > Math.min(left, right) && e < here) {
        ch = left < right ? "/" : "\\"; // fill steep walls so ridgelines stay continuous
      } else if (layer === 0 && e > rows * 0.72 && here - e < 3) {
        ch = hash(c, r) > 0.35 ? "*" : "'"; // snow on the high peaks
      } else {
        const f = LAYERS[layer].fill;
        ch = f[Math.floor(hash(c, r) * f.length)];
      }
      if (ch !== " ") grid[r * cols + c] = { ch, layer };
    }
  }
  return grid;
}

const rgb = (c: number[], a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

export function AsciiMountains({ className = "" }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let W = 0, H = 0, dpr = 1, fontPx = 12, charW = 7, lineH = 13, cols = 0, rows = 0;
    let grid: Cell[] = [];
    const base = document.createElement("canvas");
    const bctx = base.getContext("2d")!;
    const fontFamily = getComputedStyle(canvas).fontFamily || "monospace";

    const p = { x: -9999, y: -9999, inside: false };
    let energy = 0;
    let raf = 0;
    let t0 = performance.now();
    const R = () => Math.max(70, Math.min(140, W * 0.09)); // influence radius in css px

    function setFont(c: CanvasRenderingContext2D) {
      c.font = `${fontPx}px ${fontFamily}`;
      c.textBaseline = "top";
    }

    function layout() {
      W = wrap!.clientWidth;
      H = wrap!.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      fontPx = W < 640 ? 10 : 12;
      for (const [cv, c] of [[canvas!, ctx!], [base, bctx]] as const) {
        cv.width = Math.round(W * dpr);
        cv.height = Math.round(H * dpr);
        c.setTransform(dpr, 0, 0, dpr, 0, 0);
        setFont(c);
      }
      charW = ctx!.measureText("M").width || fontPx * 0.6;
      lineH = Math.round(fontPx * 1.12);
      cols = Math.ceil(W / charW);
      rows = Math.floor(H / lineH);
      grid = buildGrid(cols, rows, charW);
      const yOff = H - rows * lineH;
      bctx.clearRect(0, 0, W, H);
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const cell = grid[r * cols + c];
          if (!cell) continue;
          bctx.fillStyle = rgb(LAYERS[cell.layer].color);
          bctx.fillText(cell.ch, c * charW, yOff + r * lineH);
        }
      draw(performance.now());
    }

    function draw(now: number) {
      ctx!.clearRect(0, 0, W, H);
      ctx!.drawImage(base, 0, 0, W, H);
      if (energy < 0.01) return;
      const rad = R();
      const box = rad * 1.6;
      const yOff = H - rows * lineH;
      const c0 = Math.max(0, Math.floor((p.x - box) / charW));
      const c1 = Math.min(cols - 1, Math.ceil((p.x + box) / charW));
      const r0 = Math.max(0, Math.floor((p.y - box - yOff) / lineH));
      const r1 = Math.min(rows - 1, Math.ceil((p.y + box - yOff) / lineH));
      ctx!.clearRect(c0 * charW, yOff + r0 * lineH, (c1 - c0 + 1) * charW, (r1 - r0 + 1) * lineH);
      const t = (now - t0) / 1000;
      const still = reduce.matches;
      for (let r = r0; r <= r1; r++)
        for (let c = c0; c <= c1; c++) {
          const cell = grid[r * cols + c];
          const x = c * charW, y = yOff + r * lineH;
          const d = Math.hypot(x + charW / 2 - p.x, y + lineH / 2 - p.y);
          const f = Math.exp(-((d / rad) ** 2)) * energy;
          if (!cell) {
            // sky near the cursor gets a faint sparkle so the range feels like it breathes
            if (!still && f > 0.35 && hash(c, r + Math.floor(t * 6)) > 0.93) {
              ctx!.fillStyle = rgb(HOT, f * 0.7);
              ctx!.fillText("·", x, y);
            }
            continue;
          }
          const wave = still ? 0 : Math.sin(d / 16 - t * 7) * f;
          const lift = still ? 0 : -wave * lineH * 0.45 - f * 2;
          let ch = cell.ch;
          if (f > 0.22 && !"/\\^_".includes(ch)) {
            const k = RAMP.indexOf(ch);
            const lvl = Math.min(RAMP.length - 1, Math.max(k < 0 ? 4 : k, 3) + Math.round(f * 4 + wave * 2));
            ch = RAMP[Math.max(1, lvl)];
          }
          const col = f > 0.5 ? mix(HOT, INK, (f - 0.5) * 0.6) : mix(LAYERS[cell.layer].color, HOT, f * 2);
          ctx!.fillStyle = rgb(col);
          ctx!.fillText(ch, x, y + lift);
        }
    }

    function loop(now: number) {
      if (!reduce.matches) energy *= p.inside ? 0.985 : 0.95;
      draw(now);
      if (energy > 0.01 && !reduce.matches) raf = requestAnimationFrame(loop);
      else {
        raf = 0;
        if (energy <= 0.01) { energy = 0; draw(now); }
      }
    }
    function kick(amount: number) {
      energy = Math.min(1, energy + amount);
      if (reduce.matches) { draw(performance.now()); return; }
      if (!raf) { raf = requestAnimationFrame(loop); }
    }

    function pos(e: PointerEvent) {
      const b = canvas!.getBoundingClientRect();
      p.x = e.clientX - b.left;
      p.y = e.clientY - b.top;
      p.inside = true;
    }
    const onMove = (e: PointerEvent) => { pos(e); kick(reduce.matches ? 1 : 0.12); };
    const onDown = (e: PointerEvent) => { pos(e); t0 = performance.now(); kick(1); };
    const onLeave = () => {
      p.inside = false;
      if (reduce.matches) { energy = 0; draw(performance.now()); }
    };

    canvas.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerdown", onDown, { passive: true });
    canvas.addEventListener("pointerleave", onLeave, { passive: true });
    canvas.addEventListener("pointercancel", onLeave, { passive: true });

    let resizeRaf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(layout);
    });
    ro.observe(wrap);
    // Wait for the mono webfont/system font so glyph width is measured right.
    document.fonts?.ready.then(layout);
    layout();

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(resizeRaf);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointercancel", onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className={`relative w-full ${className}`}>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="mono absolute inset-0 block h-full w-full cursor-crosshair select-none"
        style={{ touchAction: "pan-y" }}
      />
    </div>
  );
}
