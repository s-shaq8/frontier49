import Image from "next/image";
import Link from "next/link";
import { PillNav } from "@/components/PillNav";
import { Footer } from "@/components/Footer";
import { Marquee } from "@/components/Marquee";
import { Clover } from "@/components/Clover";
import { AsciiClover } from "@/components/AsciiClover";
import { AsciiRidge } from "@/components/AsciiRidge";
import { Badge } from "@/components/Badge";
import { EVENT, SIGNUP_URL } from "@/lib/site";

// Placeholder motion-blur landscapes until Sakit's photography arrives. Swap the paths, keep the layout.
const PHOTO = {
  hero: "/photos/coast-blur.webp",
  forest: "/photos/forest-blur.webp",
  meadow: "/photos/meadow-blur.webp",
};

const wrap = "mx-auto max-w-[1280px] px-6 md:px-10";
const mono = "mono text-[0.7rem] uppercase tracking-[0.12em]";

// Inline photo "pill" set inside a headline.
function PhotoPill({ src, className = "" }: { src: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={`relative mx-[0.12em] inline-block h-[0.78em] w-[1.9em] overflow-hidden rounded-full align-[-0.06em] ${className}`}
    >
      <Image src={src} alt="" fill sizes="200px" className="object-cover" />
    </span>
  );
}

const FRAMES = [
  { src: "/duotone/crowd.webp", top: "Surrey, 2026", bottom: "A full library", dot: "#3d5a3a", cls: "sm:mt-0" },
  { src: "/duotone/keynote.webp", top: "Keynote", bottom: "AI & you", dot: "#5a4a3a", cls: "sm:mt-24" },
  { src: "/duotone/presenting.webp", top: "Finals", bottom: "Teams present", dot: "#4a5d6b", cls: "sm:mt-10" },
];

export default function Home() {
  return (
    <>
      {/* ───────── Hero: the photo leads ───────── */}
      <section className="p-2.5 md:p-4">
        <div className="grain relative flex min-h-[calc(100svh-1.25rem)] flex-col items-center overflow-hidden rounded-[22px] md:min-h-[calc(100svh-2rem)] md:rounded-[28px]">
          <Image src={PHOTO.hero} alt="" fill priority sizes="100vw" className="photo-drift object-cover" />
          {/* lift the top so the headline sits on calm sky */}
          <div className="absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-white/55 to-transparent" />

          <div className="relative z-10 mt-4 flex w-full justify-center md:mt-5">
            <PillNav />
          </div>

          <div className="relative z-10 flex flex-col items-center px-6 pt-[10vh] text-center">
            <p className="flex flex-wrap items-center justify-center rounded-full bg-white/70 px-2 py-1 text-[0.8rem] text-ink/70 backdrop-blur-sm [&>span+span]:border-l [&>span+span]:border-ink/15">
              <span className="px-3">{EVENT.season}</span>
              <span className="px-3">{EVENT.region}</span>
              <span className="px-3">{EVENT.grades}</span>
            </p>
            <h1 className="f-serif mt-8 max-w-[14ch] text-[clamp(2.8rem,7vw,6.6rem)] leading-[0.98] text-ink">
              The Surrey AI Youth Summit is back as Frontier&nbsp;49.
            </h1>
            <p className="mt-7 max-w-[34ch] text-[1.08rem] leading-relaxed text-ink/75 md:text-[1.2rem]">
              A province-wide AI competition for students in grades 8 to 12, from the 49th parallel up.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                id="interest"
                href={SIGNUP_URL}
                className="rounded-full bg-ink px-6 py-3 text-[0.95rem] font-medium text-paper transition-transform hover:-translate-y-0.5"
              >
                Register interest
              </a>
              <Link
                href="/recap"
                className="rounded-full bg-white/75 px-6 py-3 text-[0.95rem] font-medium text-ink backdrop-blur-sm transition-transform hover:-translate-y-0.5"
              >
                See 2026
              </Link>
            </div>
          </div>

          <AsciiRidge className="absolute inset-x-0 bottom-0 z-[1] text-white/70" />
          <p className={`${mono} absolute bottom-5 left-5 z-10 text-white/90 md:bottom-7 md:left-8`}>
            49°11′N 122°51′W
          </p>
          <div className="absolute bottom-5 right-5 z-10 w-[92px] text-white md:bottom-7 md:right-8 md:w-[118px]">
            <Badge />
          </div>
        </div>
      </section>

      <Marquee />

      {/* ───────── Statement ───────── */}
      <section className={`${wrap} pb-28 pt-12 md:pb-40 md:pt-20`}>
        <p className={`${mono} flex items-center gap-2 text-muted`}>
          <Clover className="h-3 w-auto text-ink" /> The competition
        </p>
        <h2 className="f-serif mt-8 text-[clamp(2.4rem,5.6vw,5.4rem)] leading-[1.04]">
          From the 49th{" "}
          <span className="whitespace-nowrap">
            parallel
            <PhotoPill src={PHOTO.forest} />
          </span>{" "}
          to the 60th, one competition for every{" "}
          <span className="whitespace-nowrap">
            student
            <Clover className="mx-[0.14em] inline-block h-[0.72em] w-auto align-[-0.04em]" />
          </span>{" "}
          in{" "}
          <span className="whitespace-nowrap">
            British
            <PhotoPill src={PHOTO.meadow} />
          </span>{" "}
          Columbia.
        </h2>

        <div className="mt-16 grid gap-10 text-[1.06rem] leading-relaxed text-ink/80 md:mt-24 md:grid-cols-12">
          <p className="md:col-span-4 md:col-start-5">
            What started as a one-day summit in a Surrey library is opening up to every school in the province.
            Students team up, pick a problem that matters where they live, and use AI to do something about it.
          </p>
          <p className="md:col-span-4">
            It&rsquo;s built for curious people, not only coders. If you can spot a problem and want to try fixing it,
            there&rsquo;s a place for you. <span className="text-muted">Placeholder copy, final details to come.</span>
          </p>
        </div>
      </section>

      {/* ───────── Photo with ASCII layered over it ───────── */}
      <section className={`${wrap} pb-28 md:pb-40`}>
        <div className="grid items-end gap-14 md:grid-cols-12">
          <div className="relative md:col-span-7">
            <div className="grain relative aspect-[4/3] overflow-hidden rounded-[6px] md:aspect-[5/4]">
              <Image src={PHOTO.forest} alt="" fill sizes="(min-width: 768px) 60vw, 100vw" className="photo-drift object-cover" />
            </div>
            <div className="absolute -bottom-10 right-4 w-[58%] rounded-[6px] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.05),0_0_0_1px_rgba(0,0,0,0.04)] md:-right-10 md:w-[52%] md:p-6">
              <AsciiClover className="text-[clamp(4.5px,0.62vw,8.5px)] text-ink/85" />
              <p className={`${mono} mt-4 flex justify-between text-muted`}>
                <span>Fig. 49</span>
                <span className="hidden sm:inline">4 · 9 · 4 · 9</span>
              </p>
            </div>
          </div>

          <div className="pt-16 md:col-span-5 md:col-start-8 md:pt-0 lg:pl-8">
            <p className={`${mono} text-muted`}>How it works</p>
            <h2 className="f-serif mt-6 text-[clamp(2.2rem,3.4vw,3.3rem)] leading-[1.05]">
              Built by students. Judged by people who build for a living.
            </h2>
            <p className="mt-8 text-[1.04rem] leading-relaxed text-ink/80">
              Workshops and mentors open up before the build begins, so no experience is needed to start. Teams
              spend the season making something real, then finalists present it in person to judges from industry
              and research.
            </p>
            <p className="mt-4 text-[0.95rem] text-muted">Placeholder copy.</p>
          </div>
        </div>
      </section>

      {/* ───────── Where it started: scattered duotone frames ───────── */}
      <section className={`${wrap} pb-28 pt-16 md:pb-40`}>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className={`${mono} text-muted`}>Where it started</p>
            <h2 className="f-serif mt-6 max-w-[16ch] text-[clamp(2.2rem,3.8vw,3.6rem)] leading-[1.04]">
              One library in Surrey, one very long day.
            </h2>
          </div>
          <Link href="/recap" className="group inline-flex items-center gap-2 text-[1rem]">
            <span className="underline decoration-1 underline-offset-[6px]">See the 2026 recap</span>
            <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
        <div className="mt-16 grid gap-12 sm:grid-cols-3 sm:gap-8">
          {FRAMES.map((f) => (
            <Link key={f.src} href="/recap" className={`group block ${f.cls}`}>
              <p className={`${mono} mb-3 leading-[1.6] text-muted`}>
                {f.top}
                <br />
                <span className="text-ink">{f.bottom}</span>
              </p>
              <div className="relative">
                <Image
                  src={f.src}
                  alt=""
                  width={1200}
                  height={880}
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:-translate-y-1"
                />
                <span className="absolute -bottom-1 -left-1 h-2 w-2 rounded-full" style={{ background: f.dot }} />
                <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-faint" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── Close: photo panel ───────── */}
      <section className="p-2.5 md:p-4">
        <div className="grain relative flex min-h-[78svh] flex-col items-center justify-center overflow-hidden rounded-[22px] px-6 text-center md:rounded-[28px]">
          <Image src={PHOTO.meadow} alt="" fill sizes="100vw" className="photo-drift object-cover" />
          <div className="absolute inset-0 bg-white/25" />
          <div className="relative z-10 flex flex-col items-center">
            <Clover className="h-10 w-auto text-ink md:h-12" />
            <h2 className="f-serif mt-8 max-w-[13ch] text-[clamp(2.6rem,6vw,5.6rem)] leading-[1.0]">
              Be first to hear when registration opens.
            </h2>
            <p className="mt-6 max-w-[38ch] text-[1.05rem] leading-relaxed text-ink/75">
              One short email when registration opens, and nothing else until then.
            </p>
            <a
              href={SIGNUP_URL}
              className="mt-9 rounded-full bg-ink px-6 py-3 text-[0.95rem] font-medium text-paper transition-transform hover:-translate-y-0.5"
            >
              Register interest
            </a>
          </div>
          <AsciiRidge className="absolute inset-x-0 bottom-0 text-white/60" />
        </div>
      </section>

      <Footer />
    </>
  );
}
