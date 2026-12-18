import type { Metadata } from "next";
import Image from "next/image";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { BlurField } from "@/components/BlurField";
import { RECAP_PHOTOS } from "@/lib/recap";

export const metadata: Metadata = {
  title: "2026 Recap · Frontier 49",
  description: "Photos from the 2026 Surrey AI Youth Summit, the event that became Frontier 49.",
};

export default function RecapPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl px-6 pb-28 md:px-10">
        <section className="pb-16 pt-16 md:pb-20 md:pt-24">
          <p className="mb-6 text-muted">2026 Recap</p>
          <h1
            className="max-w-3xl font-serif text-[clamp(2.8rem,7vw,5.6rem)] leading-[0.98] tracking-display"
            style={{ fontVariationSettings: '"opsz" 144', fontWeight: 460 }}
          >
            Where it started: the Surrey AI Youth Summit.
          </h1>
          <p className="mt-8 max-w-xl text-[1.1rem] leading-relaxed text-muted">
            Students from across Surrey spent a day building, presenting and learning together.
            Here&rsquo;s a look back before Frontier 49 takes it province-wide.
          </p>
        </section>

        {RECAP_PHOTOS.length === 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            <BlurField palette="dusk" className="aspect-[16/8] rounded-xl md:col-span-2" />
            <BlurField palette="fern" className="aspect-[4/3] rounded-xl" />
            <BlurField palette="clay" className="aspect-[4/3] rounded-xl" />
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {RECAP_PHOTOS.map((p, i) => (
              <figure key={p.src} className={p.wide ? "md:col-span-2" : ""}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  priority={i < 2}
                  sizes={p.wide ? "(min-width: 1152px) 1088px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
                  className={`w-full rounded-xl object-cover ${p.wide ? "aspect-[16/8]" : "aspect-[4/3]"}`}
                />
              </figure>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
