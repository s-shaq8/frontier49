// Fictional placeholder names and marks only. Replace with real partners once confirmed.
type Mark = "circle" | "square" | "triangle" | "arch" | "bars" | "ring";

const ORGS: { name: string; mark: Mark }[] = [
  { name: "Quillfern Labs", mark: "arch" },
  { name: "Halverholt Secondary", mark: "square" },
  { name: "Tessarine Systems", mark: "ring" },
  { name: "Mossgrove Collegiate", mark: "triangle" },
  { name: "Orrowmere Data", mark: "bars" },
  { name: "Larchwick Academy", mark: "circle" },
  { name: "Kestrelline Robotics", mark: "triangle" },
  { name: "Brindlecove Secondary", mark: "arch" },
  { name: "Stillbrook Compute", mark: "square" },
  { name: "Wendhaven Collegiate", mark: "ring" },
];

function MarkIcon({ mark }: { mark: Mark }) {
  const common = { width: 22, height: 22, viewBox: "0 0 24 24", "aria-hidden": true } as const;
  switch (mark) {
    case "circle":
      return <svg {...common}><circle cx="12" cy="12" r="9" fill="currentColor" /></svg>;
    case "ring":
      return <svg {...common}><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="3" /></svg>;
    case "square":
      return <svg {...common}><rect x="4" y="4" width="16" height="16" rx="3" fill="currentColor" /></svg>;
    case "triangle":
      return <svg {...common}><path d="M12 3 L21 20 H3 Z" fill="currentColor" /></svg>;
    case "arch":
      return <svg {...common}><path d="M4 21 V12 a8 8 0 0 1 16 0 V21 H15 V12 a3 3 0 0 0 -6 0 V21 Z" fill="currentColor" /></svg>;
    case "bars":
      return (
        <svg {...common}>
          <rect x="3" y="10" width="4" height="11" fill="currentColor" />
          <rect x="10" y="5" width="4" height="16" fill="currentColor" />
          <rect x="17" y="13" width="4" height="8" fill="currentColor" />
        </svg>
      );
  }
}

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-16 pr-16" aria-hidden={hidden || undefined}>
      {ORGS.map((o) => (
        <li key={o.name} className="flex items-center gap-2.5 whitespace-nowrap text-[1.05rem] text-muted">
          <MarkIcon mark={o.mark} />
          <span className="font-medium tracking-tight">{o.name}</span>
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  return (
    <section aria-labelledby="partners-heading" className="py-20 md:py-24">
      <h2 id="partners-heading" className="mono mx-auto mb-10 max-w-[1280px] px-6 text-center text-[0.72rem] uppercase tracking-[0.1em] text-muted md:px-10">
        Partners and schools involved
      </h2>
      <div
        className="marquee relative overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="marquee-track flex w-max">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
