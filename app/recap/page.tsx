import type { Metadata } from "next";
import Image from "next/image";
import { PillNav } from "@/components/PillNav";
import { Footer } from "@/components/Footer";
import { RECAP_PHOTOS } from "@/lib/recap";

export const metadata: Metadata = {
  title: "2026 Recap · Frontier 49",
  description: "Photos from the 2026 Surrey AI Youth Summit, the event that became Frontier 49.",
};

export default function RecapPage() {
  return (
    <>
      <div className="flex justify-center pt-5">
        <PillNav />
      </div>
      <main className="mx-auto max-w-[1280px] px-6 pb-10 md:px-10">
        <section className="flex flex-col items-center pb-20 pt-24 text-center md:pb-28 md:pt-32">
          <p className="mono text-[0.72rem] uppercase tracking-[0.1em] text-muted">2026 · Surrey, BC</p>
          <h1 className="f-serif mt-8 max-w-[14ch] text-[clamp(2.6rem,6.2vw,5.6rem)] leading-[1.02]">
            The Surrey AI Youth Summit, 2026.
          </h1>
          <p className="mt-8 max-w-lg text-[1.08rem] leading-relaxed text-muted">
            A day of building, presenting and learning together. Here&rsquo;s a look back before Frontier 49 takes it
            province-wide.
          </p>
        </section>

        <div className="grid gap-3 md:grid-cols-2 md:gap-4">
          {RECAP_PHOTOS.map((p, i) => (
            <figure key={p.src} className={p.wide ? "md:col-span-2" : ""}>
              <Image
                src={p.src}
                alt={p.alt}
                width={p.width}
                height={p.height}
                priority={i < 2}
                sizes={p.wide ? "(min-width: 1280px) 1200px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
                className={`w-full rounded-[6px] object-cover ${p.wide ? "aspect-[2/1]" : "aspect-[4/3]"}`}
              />
            </figure>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
