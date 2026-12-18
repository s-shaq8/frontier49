// The 49th parallel, as a hairline. Used sparingly as a section marker.
export function Parallel({ left = "49°N", right, tone = "ink" }: { left?: string; right?: string; tone?: "ink" | "white" }) {
  const white = tone === "white";
  return (
    <div className={`flex items-center gap-4 text-[0.78rem] tracking-[0.08em] ${white ? "text-white/75" : "text-muted"}`}>
      <span>{left}</span>
      <span className={`h-px flex-1 ${white ? "bg-white/40" : "bg-line"}`} />
      {right && <span>{right}</span>}
    </div>
  );
}
