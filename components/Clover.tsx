import { CLOVER_PATH, CLOVER_VIEWBOX } from "./clover-path";

// Sakit's clover (frontier49-clover-web.svg), inline so it takes the text colour.
export function Clover({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox={CLOVER_VIEWBOX} aria-hidden className={className} style={style}>
      <path fill="currentColor" d={CLOVER_PATH} />
    </svg>
  );
}
