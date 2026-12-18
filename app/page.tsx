import Image from "next/image";
import Link from "next/link";
import { PillNav } from "@/components/PillNav";
import { Footer } from "@/components/Footer";
import { Marquee } from "@/components/Marquee";
import { ASCII_CLOVER } from "@/lib/ascii-clover";
import { EVENT, SIGNUP_URL } from "@/lib/site";

// Stand-ins until Sakit's motion-blur photography arrives: blurred 2026 Summit crowd shots.
const HERO_PHOTO = "/photos/hero-blur.webp";
const BAND_PHOTO = "/photos/band-blur.webp";

const wrap = "mx-auto max-w-[1280px] px-6 md:px-10";
const label = "mono text-[0.72rem] uppercase tracking-[0.1em] text-muted";

const FRAMES = [
  { src: "/duotone/crowd.webp", top: "2026", bottom: "The library, full", dot: "#3d5a3a" },
  { src: "/duotone/keynote.webp", top: "Keynote", bottom: "AI & you", dot: "#5a4a3a" },
  { src: "/duotone/presenting.webp", top: "Finals", bottom: "Teams present", dot: "#4a5d6b" },
];

export default function Home() {
  return (
    <>
      {/* Hero: framed panel, pill nav, centred serif headline, grainy blur rising from the bottom */}
      <section className="p-2.5 md:p-4">
        <div className="relative flex min-h-[calc(100svh-1.25rem)] flex-col items-center overflow-hidden rounded-[22px] bg-mist md:min-h-[calc(100svh-2rem)] md:rounded-[28px]">
          <div className="relative z-10 mt-4 flex w-full justify-center md:mt-5">
            <PillNav />
          </div>

          <div className="relative z-10 flex flex-col items-center px-6 pt-[9vh] text-center md:pt-[10vh]">
            <p className="flex flex-wrap items-center justify-center rounded-full bg-[#e6e5e0] px-2 py-1 text-[0.78rem] text-muted [&>span+span]:border-l [&>span+span]:border-[#d3d2cc]">
              <span className="rounded-full px-3 py-1">{EVENT.season}</span>
              <span className="rounded-full px-3 py-1">{EVENT.region}</span>
              <span className="rounded-full px-3 py-1">{EVENT.grades}</span>
            </p>
            <h1 className="f-serif mt-8 max-w-[15ch] text-[clamp(2.5rem,6vw,5.4rem)] leading-[1.02] text-ink/90">
              The Surrey AI Youth Summit is back as Frontier&nbsp;49.
            </h1>
            <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-muted md:text-[1.15rem]">
              A province-wide AI competition for students in grades 8 to 12.
            </p>
          </div>

          {/* Blurred, grainy photo field */}
          <div
            className="grain absolute inset-x-[5%] bottom-0 h-[30%] overflow-hidden rounded-t-[48px]"
            style={{
              maskImage: "linear-gradient(to top, black 45%, transparent)",
              WebkitMaskImage: "linear-gradient(to top, black 45%, transparent)",
            }}
          >
            <Image
              src={HERO_PHOTO}
              alt=""
              fill
              priority
              sizes="90vw"
              className="scale-110 object-cover blur-[20px] brightness-[1.45] contrast-[0.8] saturate-[0.9]"
            />
          </div>
          <a
            id="interest"
            href={SIGNUP_URL}
            className="absolute bottom-7 z-10 rounded-full bg-white px-5 py-2.5 text-[0.92rem] font-medium text-ink shadow-[0_1px_2px_rgba(0,0,0,0.08)] transition-transform hover:-translate-y-0.5"
          >
            Register interest
          </a>
        </div>
      </section>

      <Marquee />

      {/* 01: editorial intro */}
      <section className={`${wrap} pb-24 pt-10 md:pb-32`}>
        <div className="grid gap-10 md:grid-cols-12">
          <p className="text-[clamp(3rem,6vw,5rem)] font-normal leading-none tracking-[-0.04em] text-faint md:col-span-6">
            01/03
          </p>
          <dl className="grid grid-cols-2 gap-8 text-[0.92rem] md:col-span-6">
            <div>
              <dt className="text-muted">Who</dt>
              <dd className="mt-1">Grades 8–12<br />Any school in BC</dd>
            </div>
            <div>
              <dt className="text-muted">Where</dt>
              <dd className="mt-1">British Columbia<br />49°N to 60°N</dd>
            </div>
          </dl>
        </div>

        <div className="mt-24 grid gap-12 md:mt-36 md:grid-cols-12">
          <h2 className="f-serif text-[clamp(2.3rem,4.4vw,3.9rem)] leading-[1.04] md:col-span-6">
            From the 49th parallel to the 60th, one competition for the whole province.
          </h2>
          <div className="space-y-5 text-[1.05rem] leading-relaxed text-ink/80 md:col-span-5 md:col-start-8">
            <p>
              What started as a one-day summit in a Surrey library now opens to every school in British Columbia.
              Students team up, pick a problem that matters where they live, and use AI to do something about it.
            </p>
            <p className="text-muted">Placeholder copy. Final details to come.</p>
          </div>
        </div>

        <div className="grain relative mt-16 aspect-[16/6] overflow-hidden rounded-[6px] md:mt-24">
          <Image src={BAND_PHOTO} alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover brightness-[1.08] saturate-[0.8]" />
        </div>
      </section>

      {/* 02: ASCII clover feature */}
      <section className={`${wrap} py-24 md:py-32`}>
        <p className="text-[clamp(3rem,6vw,5rem)] leading-none tracking-[-0.04em] text-faint">02/03</p>
        <div className="mt-16 grid items-center gap-14 md:mt-20 md:grid-cols-12">
          <figure className="md:col-span-6" aria-label="The Frontier 49 clover, drawn in the digits 4 and 9">
            <pre
              aria-hidden
              className="mono select-none overflow-hidden text-[clamp(6px,1.05vw,12.5px)] leading-[1.15] text-ink/85"
            >
              {ASCII_CLOVER}
            </pre>
          </figure>
          <div className="md:col-span-5 md:col-start-8">
            <p className="max-w-sm text-[0.98rem] leading-relaxed text-muted">
              No experience needed to start. Workshops and mentors open up before the build begins, then finalists
              present in person. Placeholder copy.
            </p>
            <h2 className="f-serif mt-10 text-[clamp(2.3rem,4.4vw,3.9rem)] leading-[1.04]">
              Built by students. Judged by people who build for a living.
            </h2>
          </div>
        </div>
      </section>

      {/* 03: where it started, duotone halftone frames */}
      <section className={`${wrap} py-24 md:py-32`}>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-[clamp(3rem,6vw,5rem)] leading-none tracking-[-0.04em] text-faint">03/03</p>
            <h2 className="f-serif mt-14 text-[clamp(2.3rem,4.4vw,3.9rem)] leading-[1.04]">Where it started.</h2>
          </div>
          <Link href="/recap" className="text-[1rem] underline decoration-1 underline-offset-[6px]">
            See the 2026 recap
          </Link>
        </div>
        <div className="mt-14 grid gap-10 sm:grid-cols-3 md:gap-8">
          {FRAMES.map((f) => (
            <Link key={f.src} href="/recap" className="group block">
              <p className={`${label} mb-3 leading-[1.5]`}>
                {f.top}
                <br />
                {f.bottom}
              </p>
              <div className="relative">
                <Image
                  src={f.src}
                  alt=""
                  width={1200}
                  height={880}
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="aspect-[4/5] w-full object-cover transition-opacity group-hover:opacity-90"
                />
                <span className="absolute -bottom-1 -left-1 h-2 w-2 rounded-full" style={{ background: f.dot }} />
                <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-faint" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Close */}
      <section className={`${wrap} py-28 text-center md:py-40`}>
        <h2 className="f-serif mx-auto max-w-[14ch] text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[1.03]">
          Be first to hear when registration opens.
        </h2>
        <a
          href={SIGNUP_URL}
          className="mt-10 inline-flex items-center rounded-full bg-ink px-6 py-3 text-[0.95rem] font-medium text-paper transition-opacity hover:opacity-85"
        >
          Register interest
        </a>
      </section>

      <Footer />
    </>
  );
}
