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
| Clover mark | drop `public/brand/clover.svg`, update `CLOVER_SRC` in `components/Logo.tsx` |
| Motion-blur photos | put files in `public/photos/`, pass `src` to each `<BlurField>` in `app/page.tsx` |
| Interest form link | `SIGNUP_URL` in `lib/site.ts` |
| Partners / schools | `ORGS` in `components/Marquee.tsx` (all placeholder names now) |
| 2026 recap photos | `public/recap/` + `RECAP_PHOTOS` in `lib/recap.ts` |

Fonts are self-hosted from `app/fonts/` (Fraunces variable, Inclusive Sans), both SIL OFL.
