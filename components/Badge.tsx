import { Clover } from "./Clover";

// Slowly rotating circular label with the clover at its centre.
export function Badge({ className = "", text = "49°00′N · British Columbia · Frontier 49 · Spring 2027 · " }: { className?: string; text?: string }) {
  return (
    <div aria-hidden className={`relative aspect-square ${className}`}>
      <svg viewBox="0 0 200 200" className="badge-spin absolute inset-0 h-full w-full">
        <defs>
          <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="mono" style={{ fontSize: 13.2, letterSpacing: "0.14em", textTransform: "uppercase" }} fill="currentColor">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <Clover className="absolute left-1/2 top-1/2 h-[34%] w-auto -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}
