import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Marquee } from "@/components/Marquee";
import { Clover } from "@/components/Clover";
import { AsciiClover } from "@/components/AsciiClover";
import { AsciiRidge } from "@/components/AsciiRidge";
import { Badge } from "@/components/Badge";
import { EVENT, JOIN_URL, NEW_TAB, PHOTOS, ROLES } from "@/lib/site";

const wrap = "mx-auto max-w-[1280px] px-6 md:px-10";
const mono = "mono text-[0.7rem] uppercase tracking-[0.12em]";
const btnInk =
  "group inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-[0.95rem] font-medium text-paper transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-ink/85";
const btnLine =
  "inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3.5 text-[0.95rem] font-medium text-ink transition-[transform,border-color] hover:-translate-y-0.5 hover:border-ink/30";

function Arrow() {
  return (
    <span aria-hidden className="mono text-[0.85em] opacity-60 transition-transform group-hover:translate-x-0.5">
      -&gt;
    </span>
  );
}

// Inline photo "pill" set inside a headline.
function PhotoPill({ src, className = "" }: { src: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={`relative mx-[0.12em] inline-block h-[0.78em] w-[1.9em] overflow-hidden rounded-full align-[-0.06em] ${className}`}
    >
      <Image src={src} alt="" fill sizes="220px" className="object-cover" />
    </span>
  );
}

// ASCII registration marks for the corners of the hero frame.
function CornerMarks() {
  const c = `${mono} absolute text-faint select-none`;
  return (
    <div aria-hidden>
      <span className={`${c} left-4 top-4 md:left-6 md:top-6`}>+</span>
      <span className={`${c} right-4 top-4 md:right-6 md:top-6`}>+</span>
      <span className={`${c} bottom-4 left-4 md:bottom-6 md:left-6`}>+</span>
      <span className={`${c} bottom-4 right-4 md:bottom-6 md:right-6`}>+</span>
    </div>
  );
}

const STRIP = [
  { p: PHOTOS.diagonal, tag: "//// wind", cls: "h-[300px] md:h-[440px]", pos: "object-[50%_40%]" },
  { p: PHOTOS.daisies, tag: "~~ drift", cls: "h-[260px] md:h-[340px] md:mt-24", pos: "object-center" },
  { p: PHOTOS.marigolds, tag: ":: bloom", cls: "h-[320px] md:h-[400px] md:mt-8", pos: "object-center" },
  { p: PHOTOS.hills, tag: "^^ ridge", cls: "h-[280px] md:h-[360px] md:mt-36", pos: "object-[50%_60%]" },
  { p: PHOTOS.field, tag: "--> pass", cls: "h-[300px] md:h-[420px] md:mt-14", pos: "object-[50%_45%]" },
];

const FRAMES = [
  { src: "/duotone/crowd.webp", top: "June 23, 2026", bottom: "A full library", cls: "sm:mt-0" },
  { src: "/duotone/keynote.webp", top: "Keynote", bottom: "AI and you", cls: "sm:mt-24" },
  { src: "/duotone/presenting.webp", top: "Finals", bottom: "Teams present", cls: "sm:mt-10" },
];

export default function Home() {
  return (
    <>
      <Navbar />

      {/* ───────── Hero: clean bordered frame, the words do the work ───────── */}
      <section className="p-2.5 md:p-4">
        <div className="relative flex min-h-[calc(100svh-1.25rem)] flex-col items-center justify-center overflow-hidden rounded-[22px] border border-line bg-white px-6 pb-36 pt-32 text-center md:min-h-[calc(100svh-2rem)] md:rounded-[28px] md:pb-40">
          <CornerMarks />

          <p className="flex flex-wrap items-center justify-center rounded-full border border-line px-2 py-1 text-[0.8rem] text-ink/65 [&>span+span]:border-l [&>span+span]:border-line">
            <span className="px-3">{EVENT.season}</span>
            <span className="px-3">{EVENT.region}</span>
            <span className="px-3">{EVENT.grades}</span>
          </p>

          <h1 className="f-serif mt-9 max-w-[13ch] text-[clamp(3rem,8vw,7.4rem)] leading-[0.95] text-ink">
            Build the AI your community needs.
          </h1>

          <p className="mt-8 max-w-[46ch] text-[1.08rem] leading-relaxed text-ink/70 md:text-[1.2rem]">
            Frontier 49 is BC&rsquo;s AI competition for students in grades 8 to 12. Form a team, pick a real problem
            where you live, and build an AI tool that fixes it. Finalists pitch to judges who build AI for a living.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href={JOIN_URL} {...NEW_TAB} className={btnInk}>
              Join the team <Arrow />
            </a>
            <Link href="#competition" className={btnLine}>
              How it works
            </Link>
          </div>

          <AsciiRidge className="absolute inset-x-0 bottom-0 text-ink/[0.13]" />
          <p className={`${mono} absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-muted md:bottom-8`}>
            49°00′N<span className="hidden sm:inline"> · from the border up</span>
          </p>
          <div className="absolute bottom-5 right-5 hidden w-[96px] text-ink/80 sm:block md:bottom-8 md:right-8 md:w-[112px]">
            <Badge />
          </div>
        </div>
      </section>

      {/* ───────── Photo strip: staggered motion-blur frames with ASCII tags ───────── */}
      <section aria-label="Photographs" className="pt-16 md:pt-24">
        <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible md:px-10 xl:mx-auto xl:max-w-[1440px]">
          {STRIP.map(({ p, tag, cls, pos }, i) => (
            <figure key={p.src} className={`group relative w-[68vw] shrink-0 snap-center sm:w-[42vw] md:w-auto ${cls}`}>
              <div className="grain relative h-full overflow-hidden rounded-[14px]">
                <Image
                  src={p.src}
                  alt=""
                  fill
                  priority={i < 2}
                  sizes="(min-width: 768px) 20vw, 70vw"
                  className={`object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.06] ${pos}`}
                />
              </div>
              <figcaption className={`${mono} absolute left-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-ink/70 backdrop-blur-sm`}>
                {tag}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Marquee />

      {/* ───────── The competition ───────── */}
      <section id="competition" className={`${wrap} scroll-mt-24 pb-28 pt-8 md:pb-40 md:pt-12`}>
        <p className={`${mono} flex items-center gap-2 text-muted`}>
          <Clover className="h-3 w-auto text-ink" /> The competition
        </p>
        <h2 className="f-serif mt-8 text-[clamp(2.4rem,5.6vw,5.4rem)] leading-[1.04]">
          From the 49th{" "}
          <span className="whitespace-nowrap">
            parallel
            <PhotoPill src={PHOTOS.diagonal.src} />
          </span>{" "}
          to the 60th, one competition for every{" "}
          <span className="whitespace-nowrap">
            student
            <Clover className="mx-[0.14em] inline-block h-[0.72em] w-auto align-[-0.04em]" />
          </span>{" "}
          in{" "}
          <span className="whitespace-nowrap">
            British
            <PhotoPill src={PHOTOS.marigolds.src} />
          </span>{" "}
          Columbia.
        </h2>

        <div className="mt-16 grid gap-10 text-[1.06rem] leading-relaxed text-ink/80 md:mt-24 md:grid-cols-12">
          <p className="md:col-span-4 md:col-start-5">
            Teams of students pick a problem that matters where they live: a bus route that never shows up, a
            language their grandparents speak and nobody is teaching, a creek nobody is measuring. Then they use AI
            to do something about it.
          </p>
          <p className="md:col-span-4">
            It&rsquo;s built for curious people, not only coders. If you can spot a problem and you want to try
            fixing it, there&rsquo;s a place for you on a team.
          </p>
        </div>
      </section>

      {/* ───────── How a season runs: photo with ASCII layered over it ───────── */}
      <section className={`${wrap} pb-32 md:pb-44`}>
        <div className="grid items-end gap-14 md:grid-cols-12">
          <div className="relative md:col-span-7">
            <div className="grain relative aspect-[4/3] overflow-hidden rounded-[14px] md:aspect-[5/4]">
              <Image
                src={PHOTOS.field.src}
                alt=""
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                className="photo-drift object-cover object-[50%_40%]"
              />
              <pre aria-hidden className="mono absolute left-5 top-5 select-none text-[11px] leading-[1.25] text-ink/65 md:left-7 md:top-7">
{`> season.start()
  workshops ... ok
  mentors ..... ok
  build ....... _`}
              </pre>
            </div>
            <div className="absolute -bottom-10 right-4 w-[58%] rounded-[14px] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.05),0_0_0_1px_rgba(0,0,0,0.04)] md:-right-10 md:w-[50%] md:p-6">
              <AsciiClover className="text-[clamp(4.5px,0.62vw,8.5px)] text-ink/85" />
              <p className={`${mono} mt-4 flex justify-between text-muted`}>
                <span>Fig. 49</span>
                <span className="hidden sm:inline">4 · 9 · 4 · 9</span>
              </p>
            </div>
          </div>

          <div className="pt-16 md:col-span-5 md:col-start-8 md:pt-0 lg:pl-8">
            <p className={`${mono} text-muted`}>How a season runs</p>
            <h2 className="f-serif mt-6 text-[clamp(2.2rem,3.4vw,3.3rem)] leading-[1.05]">
              Built by students. Judged by people who build for a living.
            </h2>
            <p className="mt-8 text-[1.04rem] leading-relaxed text-ink/80">
              Workshops and mentors open up before the build begins, so nobody needs experience to start. Teams spend
              the season making something that actually works, then finalists present it in person to judges from
              industry and research.
            </p>
            <p className={`${mono} mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-ink/60`}>
              <span>learn</span>
              <span aria-hidden className="text-faint">───&gt;</span>
              <span>build</span>
              <span aria-hidden className="text-faint">───&gt;</span>
              <span>pitch</span>
            </p>
          </div>
        </div>
      </section>

      {/* ───────── Join the team: exec recruiting ───────── */}
      <section id="team" className="scroll-mt-20 bg-mist/60 py-28 md:py-40">
        <div className={wrap}>
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className={`${mono} flex items-center gap-2 text-muted`}>
                <span aria-hidden className="text-ink">[+]</span> Now recruiting · executive team
              </p>
              <h2 className="f-serif mt-7 text-[clamp(2.4rem,5vw,4.8rem)] leading-[1.02]">
                Frontier 49 is run by students. We need a few more.
              </h2>
            </div>
            <p className="text-[1.06rem] leading-relaxed text-ink/75 md:col-span-4 md:col-start-9">
              We&rsquo;re building the team that takes this province-wide. Pick the part you want to own. You
              don&rsquo;t need to have done it before, you need to care about getting it right.
            </p>
          </div>

          <ul className="mt-16 border-t border-ink/10 md:mt-24">
            {ROLES.map((r) => (
              <li key={r.name} className="group border-b border-ink/10">
                <a
                  href={JOIN_URL}
                  {...NEW_TAB}
                  className="grid grid-cols-[3.2rem_1fr_auto] items-center gap-x-4 gap-y-2 py-7 md:grid-cols-[5rem_minmax(0,1fr)_minmax(0,1.3fr)_auto] md:gap-x-8 md:py-9"
                >
                  <span aria-hidden className="mono text-[0.85rem] text-faint transition-colors group-hover:text-ink">
                    {r.glyph}
                  </span>
                  <span className="f-serif text-[clamp(1.9rem,3.4vw,3rem)] leading-none">{r.name}</span>
                  <span className="col-span-2 col-start-2 row-start-2 max-w-[48ch] text-[0.98rem] leading-relaxed text-ink/70 md:col-span-1 md:col-start-3 md:row-start-1">
                    {r.line}
                  </span>
                  <span
                    aria-hidden
                    className="relative col-start-3 row-start-1 h-12 w-12 overflow-hidden rounded-full transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-28 md:col-start-4 md:h-14 md:w-14 md:group-hover:w-36"
                  >
                    <Image src={r.photo.src} alt="" fill sizes="160px" className="object-cover" />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div id="apply" className="mt-14 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[44ch] text-[1rem] text-ink/70">
              Grades 8 to 12, anywhere in BC. Applications are short: who you are, which role, and one problem
              you&rsquo;d want a team to take on.
            </p>
            <a href={JOIN_URL} {...NEW_TAB} className={btnInk}>
              Join the team <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* ───────── Where it started ───────── */}
      <section id="story" className={`${wrap} scroll-mt-24 pb-28 pt-28 md:pb-40 md:pt-40`}>
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className={`${mono} text-muted`}>Where it started</p>
            <h2 className="f-serif mt-6 max-w-[17ch] text-[clamp(2.2rem,3.8vw,3.6rem)] leading-[1.04]">
              Before it was Frontier 49, it was one library in Surrey.
            </h2>
          </div>
          <div className="text-[1.04rem] leading-relaxed text-ink/75 md:col-span-4 md:col-start-9">
            <p>
              On June 23, 2026, the Fleetwood Park AI Club ran the first Surrey AI Youth Summit: one very long day of
              teams building, mentors helping and judges walking the tables.
            </p>
            <p className="mt-4">
              This year it opens to every school in the province, under a new name: the 49th parallel, BC&rsquo;s
              southern border, and the starting line.
            </p>
            <Link href="/recap" className="group mt-8 inline-flex items-center gap-2 text-[1rem] text-ink">
              <span className="underline decoration-1 underline-offset-[6px]">See the 2026 recap</span>
              <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
        <div className="mt-16 grid gap-12 sm:grid-cols-3 sm:gap-8 md:mt-24">
          {FRAMES.map((f) => (
            <Link key={f.src} href="/recap" className={`group block ${f.cls}`}>
              <p className={`${mono} mb-3 leading-[1.6] text-muted`}>
                {f.top}
                <br />
                <span className="text-ink">{f.bottom}</span>
              </p>
              <Image
                src={f.src}
                alt=""
                width={1200}
                height={880}
                sizes="(min-width: 640px) 33vw, 100vw"
                className="aspect-[4/5] w-full rounded-[6px] object-cover transition-transform duration-500 group-hover:-translate-y-1"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── Close: photo panel ───────── */}
      <section className="p-2.5 md:p-4">
        <div className="grain relative flex min-h-[88svh] flex-col items-center overflow-hidden rounded-[22px] px-6 pt-16 text-center md:rounded-[28px] md:pt-20">
          <Image src={PHOTOS.hills.src} alt="" fill sizes="100vw" className="photo-drift object-cover object-[50%_0%]" />
          <div className="absolute inset-x-0 top-0 h-3/5 bg-gradient-to-b from-white/60 via-white/25 to-transparent" />
          <div className="relative z-10 flex flex-col items-center">
            <Clover className="h-10 w-auto text-ink md:h-12" />
            <h2 className="f-serif mt-8 max-w-[14ch] text-[clamp(2.6rem,6vw,5.6rem)] leading-[1.0]">
              Help build BC&rsquo;s AI competition.
            </h2>
            <p className="mt-6 max-w-[40ch] rounded-2xl bg-white/75 px-5 py-3 text-[1.02rem] leading-relaxed text-ink/80 backdrop-blur-md">
              Logistics, sponsorships, outreach, design and tech. Pick a role and make Spring 2027 happen.
            </p>
            <a
              href={JOIN_URL}
              {...NEW_TAB}
              className="group mt-6 inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-[0.95rem] font-medium text-ink shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)] transition-transform hover:-translate-y-0.5"
            >
              Join the team <Arrow />
            </a>
          </div>
          <AsciiRidge className="absolute inset-x-0 bottom-0 text-white/70" />
        </div>
      </section>

      <Footer />
    </>
  );
}
