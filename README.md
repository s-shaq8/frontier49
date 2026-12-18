# Frontier 49

Landing site for Frontier 49, BC's AI competition for grades 8–12 (formerly the Surrey AI Youth Summit).

Next.js 16 (App Router) + Tailwind v4. Deploys to Vercel with no config.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Swapping in real assets

| What | Where |
| --- | --- |
| Clover mark | real files in `public/brand/` (from Sakit). `components/clover-path.ts` holds the web SVG path; the lockup is built in code in `components/Logo.tsx` |
| Motion-blur photos | `public/photos/` (Sakit's photos from Drive; #5 cropped of its grey bars). Registered in `PHOTOS` in `lib/site.ts`. next/image serves AVIF/WebP |
| ASCII clover | regenerate `lib/ascii-clover.ts` if the clover changes |
| Exec-team application link | `APPLY_URL` in `lib/site.ts` (**placeholder**) |
| Exec roles | `ROLES` in `lib/site.ts` |
| Footer mountains | `components/AsciiMountains.tsx` (canvas; redraws only near the pointer, idle otherwise) |
| Partners / schools | `ORGS` in `components/Marquee.tsx` (all placeholder names now) |
| 2026 recap photos | `public/recap/` + `RECAP_PHOTOS` in `lib/recap.ts` |

Fonts are self-hosted from `app/fonts/` (Fraunces variable, Inclusive Sans), both SIL OFL.
