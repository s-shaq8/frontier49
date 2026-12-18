import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Clover } from "@/components/Clover";
import { AsciiClover } from "@/components/AsciiClover";
import { AsciiRidge } from "@/components/AsciiRidge";
import { TextReveal } from "@/components/ui/text-reveal";
import { VelocityRow } from "@/components/ui/scroll-velocity";
import { PhotoReveal } from "@/components/ui/photo-reveal";
import { JOIN_URL, NEW_TAB, PHOTOS, ROLES, IDEAS } from "@/lib/site";

const wrap = "mx-auto max-w-[1280px] px-6 md:px-10";
const mono = "mono text-[0.7rem] uppercase tracking-[0.12em]";
const btnInk =
  "group inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-[0.95rem] font-medium text-paper transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-ink/85";

function Arrow() {
  return (
    <span aria-hidden className="mono text-[0.85em] opacity-60 transition-transform group-hover:translate-x-0.5">
      -&gt;
    </span>
  );
}

const FRAMES = [
  { src: "/duotone/crowd.webp", top: "June 23, 2026", bottom: "A full library", cls: "sm:mt-0" },
  { src: "/duotone/keynote.webp", top: "Keynote", bottom: "AI and you", cls: "sm:mt-24" },
  { src: "/duotone/presenting.webp", top: "Finals", bottom: "Teams present", cls: "sm:mt-10" },
];

export default function Home() {
  return (
    <>
      <Navbar />

      {/* ───────── Hero: framed, left-aligned, type does the work ───────── */}
      <section className="p-2.5 md:p-4">
        <div className="relative flex min-h-[calc(100svh-1.25rem)] flex-col justify-between overflow-hidden rounded-[22px] border border-line bg-white px-6 pb-8 pt-28 md:min-h-[calc(100svh-2rem)] md:rounded-[28px] md:px-12 md:pb-12 md:pt-32">
          <div className={`${mono} flex flex-wrap justify-between gap-x-8 gap-y-2 text-muted`}>
            <span>Spring 2027 · Grades 8–12</span>
            <span>Open to every school in British Columbia</span>
          </div>

          <div aria-hidden className="pointer-events-none absolute right-12 top-[25%] hidden w-[min(23vw,330px)] lg:block">
            <AsciiClover className="text-[clamp(4.5px,0.48vw,7px)] text-ink/[0.45]" />
          </div>

          <div className="relative mt-16">
            <h1 className="f-serif max-w-[16ch] text-[clamp(3.4rem,9vw,10rem)] leading-[0.9] tracking-[-0.03em] text-ink">
              Build the AI your community needs.
            </h1>
            <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-end">
              <p className="max-w-[44ch] text-[1.08rem] leading-relaxed text-ink/70 md:col-span-6 md:text-[1.18rem]">
                Frontier 49 is BC&rsquo;s AI competition for high school students. Find a problem you can see from
                your own street, build an AI tool that actually fixes it, and bring it to the finals.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 md:col-span-6 md:justify-end">
                <Link href="#ideas" className="text-[0.95rem] text-ink underline decoration-ink/25 underline-offset-[6px] hover:decoration-ink">
                  What could you build?
                </Link>
                <a href={JOIN_URL} {...NEW_TAB} className={btnInk}>
                  Join the team <Arrow />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Big type that moves with the scroll ───────── */}
      <section aria-label="Frontier 49" className="overflow-hidden py-16 md:py-24">
        <VelocityRow baseVelocity={2.2} className="py-1">
          <span className="f-serif px-[0.35em] text-[clamp(3.4rem,9vw,8.5rem)] leading-none">Build something real</span>
          <Clover className="h-[clamp(2rem,5vw,4.5rem)] w-auto text-ink" />
          <span className="f-serif px-[0.35em] text-[clamp(3.4rem,9vw,8.5rem)] italic leading-none text-ink/35">grades 8 to 12</span>
          <Clover className="h-[clamp(2rem,5vw,4.5rem)] w-auto text-ink" />
        </VelocityRow>
        <VelocityRow baseVelocity={1.6} direction={-1} className="mt-2 py-1">
          <span className="mono px-6 text-[clamp(0.9rem,1.6vw,1.3rem)] uppercase tracking-[0.18em] text-muted">
            Surrey · Prince George · Tofino · Kelowna · Terrace · Nanaimo · Cranbrook · Richmond · Fort St. John · Victoria ·
          </span>
        </VelocityRow>
      </section>

      {/* ───────── Full-bleed photo moment ───────── */}
      <PhotoReveal src={PHOTOS.diagonal.src} position="50% 30%" className="h-[115svh]">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/55 to-transparent" />
        <div className={`${wrap} relative flex h-full flex-col justify-between py-16 md:py-24`}>
          <p className={`${mono} text-ink/70`}>49°00′N → 60°00′N</p>
          <h2 className="f-serif max-w-[12ch] text-[clamp(3rem,8vw,8rem)] leading-[0.92] tracking-[-0.025em] text-ink">
            From the 49th parallel to the 60th.
          </h2>
          <p className="max-w-[36ch] self-end rounded-2xl bg-white/80 p-5 text-[1.02rem] leading-relaxed text-ink/80 backdrop-blur-md">
            One competition for every student in British Columbia. Big city or two-hundred-person town, if you can
            spot a problem, there&rsquo;s a place for you on a team.
          </p>
        </div>
      </PhotoReveal>

      {/* ───────── Manifesto: scroll-driven word reveal ───────── */}
      <section id="competition" className={`${wrap} scroll-mt-24`}>
        <TextReveal
          className="md:pr-[12%]"
          emphasis={["window", "works"]}
          text="Most of what you hear about AI happens somewhere else, to someone else. Frontier 49 flips that. Pick a problem you can see from your own window, build the thing that fixes it, and show it to people who can tell you whether it works."
        />
      </section>

      {/* ───────── Dense moment: an index of ideas ───────── */}
      <section id="ideas" className={`${wrap} scroll-mt-24 pb-32 pt-10 md:pb-44`}>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <h2 className="f-serif text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1.04]">Problems worth stealing.</h2>
              <p className="mt-6 max-w-[34ch] text-[1rem] leading-relaxed text-ink/70">
                A few starting points. They&rsquo;re examples, not a list to pick from: the best projects come from
                something only your team has noticed.
              </p>
              <div className="grain relative mt-10 hidden aspect-[3/4] overflow-hidden rounded-[14px] md:block">
                <Image src={PHOTOS.marigolds.src} alt="" fill sizes="30vw" className="object-cover" />
              </div>
            </div>
          </div>
          <ul className="md:col-span-8 md:col-start-5 md:columns-2 md:gap-10">
            {IDEAS.map((i, n) => (
              <li key={i.text} className={`mb-0 break-inside-avoid border-t border-line py-5 ${n >= 8 ? "hidden md:block" : ""}`}>
                <p className={`${mono} text-faint`}>{i.tag}</p>
                <p className="mt-2 text-[1.05rem] leading-snug text-ink/85">{i.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── How a season runs ───────── */}
      <section className={`${wrap} pb-32 md:pb-44`}>
        <div className="grid items-end gap-14 md:grid-cols-12">
          <div className="relative md:col-span-7">
            <div className="grain relative aspect-[4/3] overflow-hidden rounded-[14px] md:aspect-[5/4]">
              <Image src={PHOTOS.field.src} alt="" fill sizes="(min-width: 768px) 60vw, 100vw" className="photo-drift object-cover object-[50%_40%]" />
            </div>
          </div>
          <div className="md:col-span-5 md:col-start-8 lg:pl-8">
            <h2 className="f-serif text-[clamp(2.2rem,3.4vw,3.3rem)] leading-[1.05]">No experience needed to start. Plenty needed to finish.</h2>
            <p className="mt-8 text-[1.04rem] leading-relaxed text-ink/80">
              The season opens with workshops and mentors, so a team that has never trained a model can still get
              one working. Then teams build through the spring, and finalists present what they made in person.
            </p>
            <p className="mt-4 text-[0.95rem] text-muted">Dates, venue and prizes will be announced before registration opens.</p>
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
            <h2 className="f-serif max-w-[17ch] text-[clamp(2.2rem,3.8vw,3.6rem)] leading-[1.04]">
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
        <div className="mt-16 grid grid-cols-3 gap-3 sm:gap-8 md:mt-24">
          {FRAMES.map((f) => (
            <Link key={f.src} href="/recap" className={`group block ${f.cls}`}>
              <p className={`${mono} mb-3 hidden leading-[1.6] text-muted sm:block`}>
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
