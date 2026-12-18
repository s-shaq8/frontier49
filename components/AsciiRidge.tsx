import { ASCII_RIDGE } from "@/lib/ascii-ridge";

// Endless ASCII ridgeline. The pan echoes the motion blur in the photos.
export function AsciiRidge({ className = "" }: { className?: string }) {
  const lines = ASCII_RIDGE.split("\n");
  const doubled = lines.map((l) => l + l).join("\n");
  return (
    <div aria-hidden className={`pointer-events-none overflow-hidden ${className}`}>
      <pre className="mono ridge-track w-max select-none text-[11px] leading-[1.05]">{doubled}</pre>
    </div>
  );
}
