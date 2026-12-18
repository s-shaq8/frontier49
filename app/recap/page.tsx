import type { Metadata } from "next";
import Image from "next/image";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Parallel } from "@/components/Parallel";
import { RECAP_PHOTOS } from "@/lib/recap";

export const metadata: Metadata = {
  title: "2026 Recap · Frontier 49",
  description: "Photos from the 2026 Surrey AI Youth Summit, the event that became Frontier 49.",
};

export default function RecapPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-[1400px] px-6 pb-16 md:px-12">
        <section className="pb-16 pt-20 md:pb-24 md:pt-28">
          <Parallel left="2026" right="Surrey, BC" />
          <h1 className="f-serif mt-14 max-w-[14ch] text-[clamp(2.8rem,7vw,6.4rem)] leading-[1.0]">
            The Surrey AI Youth Summit, 2026.
          </h1>
          <p className="mt-10 max-w-xl text-[1.15rem] leading-relaxed text-muted">
            A day of building, presenting and learning together. Here&rsquo;s a look back before Frontier 49
            takes it province-wide.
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
                sizes={p.wide ? "(min-width: 1400px) 1304px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
                className={`w-full rounded-[4px] object-cover ${p.wide ? "aspect-[2/1]" : "aspect-[4/3]"}`}
              />
            </figure>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
