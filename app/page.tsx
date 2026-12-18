import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { BlurField } from "@/components/BlurField";
import { Marquee } from "@/components/Marquee";
import { CLOVER_SRC } from "@/components/Logo";
import { EVENT, SIGNUP_URL } from "@/lib/site";

const FACTS = [
  { label: "Who", value: "Students in grades 8–12 from any school in BC" },
  { label: "When", value: "Spring 2027, exact dates to be announced" },
  { label: "Format", value: "Teams of 1–4 build and present an AI project" },
  { label: "Cost", value: "Free to enter" },
];

const STEPS = [
  {
    n: "01",
    title: "Register",
    body: "Sign up solo or as a team. No prior experience needed: we share starter resources and workshops before the build period opens.",
  },
  {
    n: "02",
    title: "Build",
    body: "Pick a real problem in your school, community or the land around you, and build something with AI that addresses it.",
  },
  {
    n: "03",
    title: "Present",
    body: "Finalists present to a panel of judges from industry and academia at the in-person finale. Placeholder copy, details to come.",
  },
];

export default function Home() {
  return (
    <>
      <Nav />

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 pb-16 pt-16 md:px-10 md:pb-24 md:pt-28">
          <p className="mb-8 text-[1.05rem] text-muted">
            The Surrey AI Youth Summit is back as Frontier 49.
          </p>
          <h1
            className="flex items-center gap-[0.22em] font-serif text-[clamp(3.5rem,11vw,9.5rem)] leading-[0.92] tracking-display"
            style={{ fontVariationSettings: '"opsz" 144', fontWeight: 480 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={CLOVER_SRC} alt="" className="h-[0.82em] w-[0.82em] shrink-0" />
            Frontier 49
          </h1>
          <p className="mt-10 max-w-2xl text-[clamp(1.25rem,2.2vw,1.6rem)] leading-snug">
            A province-wide AI competition where BC&rsquo;s students build what comes next.
          </p>
          <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.98rem] text-muted">
              {EVENT.season} <span aria-hidden>·</span> {EVENT.region} <span aria-hidden>·</span> {EVENT.grades}
            </p>
            <a
              id="interest"
              href={SIGNUP_URL}
              className="inline-flex w-fit items-center rounded-full bg-ink px-6 py-3 text-[0.98rem] font-medium text-paper transition-opacity hover:opacity-85"
            >
              Register interest
            </a>
          </div>
        </section>

        {/* Full-bleed photo */}
        <BlurField palette="fern" className="h-[62vh] min-h-[360px] w-full" />

        <Marquee />

        {/* About */}
        <section id="about" className="mx-auto max-w-6xl border-t border-line px-6 py-24 md:px-10 md:py-32">
          <div className="grid gap-14 md:grid-cols-[1fr_1fr] md:gap-20">
            <div>
              <h2
                className="font-serif text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.02] tracking-heading"
                style={{ fontVariationSettings: '"opsz" 96', fontWeight: 450 }}
              >
                One competition for every corner of the province.
              </h2>
              <p className="mt-8 max-w-md text-[1.08rem] leading-relaxed text-muted">
                What started in Surrey is opening up to all of British Columbia. Frontier 49 brings
                students together to learn, build and show what young people can do with AI.
                Placeholder copy.
              </p>
            </div>
            <dl className="divide-y divide-line border-y border-line self-start">
              {FACTS.map((f) => (
                <div key={f.label} className="grid grid-cols-[6rem_1fr] gap-4 py-5">
                  <dt className="text-muted">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <BlurField palette="moss" className="aspect-[16/7] w-full rounded-2xl" />
        </div>

        {/* How it works */}
        <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
          <h2
            className="max-w-xl font-serif text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.02] tracking-heading"
            style={{ fontVariationSettings: '"opsz" 96', fontWeight: 450 }}
          >
            How it works
          </h2>
          <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
            {STEPS.map((s) => (
              <li key={s.n} className="border-t border-ink pt-5">
                <p className="text-sm text-muted">{s.n}</p>
                <h3
                  className="mt-3 font-serif text-[1.7rem] tracking-heading"
                  style={{ fontVariationSettings: '"opsz" 48', fontWeight: 480 }}
                >
                  {s.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <Footer />
    </>
  );
}
