import Link from "next/link";
import { Lockup } from "./Logo";
import { AsciiMountains } from "./AsciiMountains";
import { JOIN_URL, NEW_TAB } from "@/lib/site";

const mono = "mono text-[0.7rem] uppercase tracking-[0.12em]";

export function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-6 pt-24 md:px-10 md:pt-32">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <Link href="/" aria-label="Frontier 49 home" className="text-[clamp(2.6rem,5vw,4rem)] text-ink">
              <Lockup />
            </Link>
            <p className="mt-6 max-w-[36ch] text-[1rem] leading-relaxed text-muted">
              An AI competition for BC students in grades 8 to 12. No experience needed. Run by students at the Fleetwood Park AI Club.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 md:col-span-5 md:col-start-8">
            <div>
              <p className={`${mono} text-faint`}>Site</p>
              <ul className="mt-5 space-y-3 text-[0.98rem]">
                <li><Link href="/#competition" className="text-ink/75 hover:text-ink">The competition</Link></li>
                <li><Link href="/#story" className="text-ink/75 hover:text-ink">Our story</Link></li>
                <li><Link href="/recap" className="text-ink/75 hover:text-ink">2026 Recap</Link></li>
              </ul>
            </div>
            <div>
              <p className={`${mono} text-faint`}>Get involved</p>
              <ul className="mt-5 space-y-3 text-[0.98rem]">
                <li><a href={JOIN_URL} {...NEW_TAB} className="text-ink/75 hover:text-ink">Join the team</a></li>
                <li><Link href="/#team" className="text-ink/75 hover:text-ink">Exec roles</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className={`${mono} mt-20 flex flex-col gap-2 border-t border-line pt-5 text-muted sm:flex-row sm:justify-between`}>
          <span>© {new Date().getFullYear()} Frontier 49</span>
          <span className="hidden sm:inline">Move your cursor over the range ↓</span>
          <span>49°00′N · British Columbia</span>
        </div>
      </div>
      <AsciiMountains className="mt-6 h-[190px] sm:h-[260px] md:h-[320px]" />
    </footer>
  );
}
