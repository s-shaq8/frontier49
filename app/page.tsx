import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Marquee } from "@/components/Marquee";
import { Lockup } from "@/components/Logo";
import { Parallel } from "@/components/Parallel";
import { EVENT, SIGNUP_URL } from "@/lib/site";

// Stand-ins: motion-blurred 2026 Summit crowd shots. Swap for Sakit's nature blur photos.
const HERO_PHOTO = "/photos/hero-blur.webp";
const BAND_PHOTO = "/photos/band-blur.webp";

const wrap = "mx-auto max-w-[1400px] px-6 md:px-12";

export default function Home() {
  return (
    <>
      {/* Hero: full-bleed photo, lockup set large over it */}
      <section className="relative flex min-h-[640px] flex-col overflow-hidden text-white h-[100svh]">
        <Image src={HERO_PHOTO} alt="" fill priority sizes="100vw" className="object-cover brightness-[0.62]" />
        <Nav tone="white" overlay />

        <div className={`${wrap} relative mt-auto w-full pb-8 md:pb-10`}>
          <p className="mb-6 text-[1rem] text-white/85 md:text-[1.1rem]">
            The Surrey AI Youth Summit is back as Frontier 49.
          </p>
          <h1 className="text-[clamp(2.6rem,11.2vw,12rem)]">
            <span className="sr-only">Frontier 49</span>
            <span aria-hidden>
              <Lockup tone="white" />
            </span>
          </h1>

          <div className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
            <p className="max-w-[30ch] text-balance text-[1.2rem] leading-snug md:text-[1.35rem]">
              A province-wide AI competition for students who want to build what comes next.
            </p>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
              <p className="text-[0.95rem] text-white/80">
                {EVENT.season} <span aria-hidden>·</span> {EVENT.region} <span aria-hidden>·</span> {EVENT.grades}
              </p>
              <a
                id="interest"
                href={SIGNUP_URL}
                className="inline-flex w-fit items-center rounded-full bg-white px-6 py-3 text-[0.98rem] font-medium text-ink transition-opacity hover:opacity-90"
              >
                Register interest
              </a>
            </div>
          </div>

          <div className="mt-10">
            <Parallel tone="white" right="British Columbia" />
          </div>
        </div>
      </section>

      <Marquee />

      {/* Statement 1 */}
      <section className={`${wrap} pb-32 md:pb-44`}>
        <h2 className="f-serif max-w-[18ch] text-[clamp(2.6rem,6.4vw,6.2rem)] leading-[1.02]">
          From the 49th parallel to the 60th, one competition for every student in BC.
        </h2>
        <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-12">
          <p className="text-[0.85rem] tracking-[0.04em] text-muted md:col-span-3">The competition</p>
          <p className="max-w-xl text-[1.15rem] leading-relaxed md:col-span-6">
            What started as a one-day summit in Surrey now opens to the whole province. Students in grades 8
            to 12 team up, pick a problem that matters where they live, and use AI to do something about it.
            Placeholder copy.
          </p>
        </div>
      </section>

      {/* Statement 2: second full-bleed photo */}
      <section className="relative flex min-h-[85svh] items-end overflow-hidden text-white">
        <Image src={BAND_PHOTO} alt="" fill sizes="100vw" className="object-cover brightness-[0.6]" />
        <div className={`${wrap} relative w-full pb-14 md:pb-20`}>
          <h2 className="f-serif max-w-[16ch] text-[clamp(2.6rem,6.4vw,6.2rem)] leading-[1.02]">
            Built by students. Judged by people who build for a living.
          </h2>
          <p className="mt-10 max-w-lg text-[1.1rem] leading-relaxed text-white/85">
            Finalists present their work in person to judges from industry and research. No experience
            needed to start: workshops and mentors open up before the build begins. Placeholder copy.
          </p>
        </div>
      </section>

      {/* Where it started */}
      <section className={`${wrap} py-32 md:py-44`}>
        <Parallel left="2026" right="Surrey, BC" />
        <div className="mt-14 flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <h2 className="f-serif text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.02]">Where it started.</h2>
          <Link href="/recap" className="text-[1.05rem] underline decoration-1 underline-offset-[6px]">
            See the 2026 Summit recap
          </Link>
        </div>
        <Link href="/recap" className="mt-12 block overflow-hidden rounded-[4px]">
          <Image
            src="/recap/group.webp"
            alt="Students, organizers, mentors and judges at the 2026 Surrey AI Youth Summit"
            width={1600}
            height={1200}
            sizes="(min-width: 1400px) 1304px, 100vw"
            className="aspect-[21/9] w-full object-cover transition-transform duration-700 hover:scale-[1.015]"
          />
        </Link>
      </section>

      {/* Close */}
      <section className={`${wrap} border-t border-line py-32 text-center md:py-44`}>
        <h2 className="f-serif mx-auto max-w-[16ch] text-[clamp(2.6rem,6.4vw,6.2rem)] leading-[1.02]">
          Be first to hear when registration opens.
        </h2>
        <a
          href={SIGNUP_URL}
          className="mt-12 inline-flex items-center rounded-full bg-ink px-7 py-3.5 text-[1rem] font-medium text-paper transition-opacity hover:opacity-85"
        >
          Register interest
        </a>
      </section>

      <Footer />
    </>
  );
}
