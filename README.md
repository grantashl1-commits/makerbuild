# Maker Build website

Website concept for [Maker Build](https://www.makerbuild.co.nz), an award-winning, family-owned building company in Kinloch, Taupō.

Built with Next.js (App Router), Tailwind CSS, GSAP (ScrollTrigger + SplitText) and Lenis. Content is managed in Sanity Studio at `/studio`, and the contact form sends email through Resend, with each enquiry also saved in the Studio (Supabase optional).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

No environment variables are needed for the demo. It renders the bundled content in `src/content/site.ts`. Copy `.env.example` to `.env.local` to connect the services.

## What's where

| Path | |
| --- | --- |
| `src/app/(site)` | Pages: home, projects (+ detail), awards, services, about, testimonials, contact |
| `src/components/motion` | Smooth scroll, preloader, page curtain, cursor, text reveals, zoom scene, horizontal rail, marquee, parallax |
| `src/components/icons.tsx` | Custom icon set drawn from the logo geometry (no icon fonts, no emoji) |
| `src/components/brand*.tsx` | Logo mark, wordmark and lockup, vector-traced from the original |
| `src/content` | Bundled content + types (also the Sanity seed) |
| `src/lib/cms.ts` | Reads from Sanity when configured, otherwise falls back to bundled content |
| `sanity/`, `sanity.config.tsx` | Studio schemas + desk structure |
| `scripts/seed-sanity.ts` | Uploads all current content and media into Sanity |
| `public/media` | Photos and muted, web-encoded videos |

## Design notes

- The palette comes from the Lacebark home at dusk: charcoal cladding, cedar, and the warm glow of the gable windows. A board-formed concrete texture appears as a quiet material cue.
- The type pairs Outfit for headlines and body, Cormorant Garamond italic for accents, and Barlow Condensed for labels, echoing the condensed logo wordmark.
- The motion borrows from the reference sites:
  - a scroll-driven zoom from a small window to full bleed
  - a pinned project rail that moves sideways as you scroll down
  - masked line-by-line headline reveals
  - a statement whose words brighten as you scroll
  - a sticky process story with crossfading media
  - one-line banners that react to scroll speed
  - a custom "View" cursor
  - a page-transition curtain
- All motion respects `prefers-reduced-motion`.

See [`docs/CMS.md`](docs/CMS.md) for setting up client editing and [`docs/HANDOVER.md`](docs/HANDOVER.md) for content still to confirm.
