# Editing the site (Sanity CMS)

The site is built so Maker Build can change text, photos, videos, projects,
awards, team and testimonials themselves, without going back to a developer.
Editing happens in **Sanity Studio**, which lives on the website itself at
`https://www.makerbuild.co.nz/studio`.

## Cost

Sanity's **Free** plan is enough for a site this size (at the time of writing:
up to 20 editor seats, 10,000 documents, generous asset storage/bandwidth).
Check https://www.sanity.io/pricing before signing up, as limits change.

## One-time setup (developer, ~15 minutes)

1. Sign in at https://www.sanity.io/manage with the Maker Build Google account and
   **Create project** → name `Maker Build`, dataset `production` (public).
2. In the project: **API → CORS origins** → add `http://localhost:3000` and
   `https://www.makerbuild.co.nz` (tick *Allow credentials*). Add the Vercel
   preview domain too if you want the Studio on previews.
3. **API → Tokens** → add an *Editor* token (only needed for the seed step).
4. Add to `.env.local` (and to Vercel → Project → Settings → Environment Variables):
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=xxxxxxxx
   NEXT_PUBLIC_SANITY_DATASET=production
   SANITY_API_WRITE_TOKEN=sk...          # local only, for seeding
   SANITY_REVALIDATE_SECRET=some-long-random-string
   ```
5. Load everything that's on the site today into Sanity:
   ```
   npm run seed:sanity
   ```
   This uploads every photo/video and creates all documents. It's safe to re-run
   (it replaces the seeded documents by ID).
6. **API → Webhooks** → create a webhook:
   - URL: `https://www.makerbuild.co.nz/api/revalidate?secret=<SANITY_REVALIDATE_SECRET>`
   - Dataset: `production`, Trigger on: create, update, delete, HTTP method: POST.

   Published changes then appear on the live site within a few seconds
   (otherwise within 60 seconds).
7. **Members** → invite Aaron and Kyly as *Administrators* (the Free plan only has Administrator and Viewer roles).

Until step 4 is done the site simply renders the bundled content in
`src/content/site.ts`, and `/studio` shows a "not connected yet" note.

## Day-to-day editing (client)

Go to `/studio` and sign in.

| To change…                              | Open…                         |
| --------------------------------------- | ----------------------------- |
| Phone, email, socials, homepage videos  | Site settings                 |
| Homepage headline, banner, about story  | Page text                     |
| Add a new home / update photos          | Projects → + / pick a project |
| Project filters, map pin, m², materials, client quote | Projects → (pick one) → Main |
| Award results                           | Awards (then link on project) |
| Testimonials                            | Testimonials                  |
| Team members, roles, bios + headshots   | Team (drag order with "Sort order") |
| About page story, team banner, family photo | Page text → About page   |
| Social grid, awards night, press photos | Photo sets                    |

Tips
- Every photo asks for **alt text**: a short plain description, e.g.
  "Kitchen with black cabinetry". It helps Google and screen readers.
- Use the **hotspot** tool on a photo to choose what stays in frame when it's cropped.
- Gallery rows: pick a layout (full / side-by-side / offset / three across),
  then add exactly that many photos.
- Videos: MP4, ideally 1080p and under ~20MB. They always play muted.
- Nothing goes live until you press **Publish**.

## Live Instagram grid

The homepage "Follow the crew" grid shows the latest Instagram posts once a
feed is connected, refreshing hourly. Easiest: create a free feed at
behold.so for @maker_build_nz and set `BEHOLD_FEED_URL` in the hosting
environment variables. (Alternatively `INSTAGRAM_ACCESS_TOKEN`, but Meta
tokens expire every 60 days.) Until then it shows the bundled photos.

## Projects showcase fields

Each project has optional fields that power the projects page:
- **Filter category**: New build, or Renovation / alteration / addition.
- **Suburb**: places the home on the Lake Taupō map. Suburb only, never a street address (the map is public).
- **Size (m²)**: counts up on the full-screen scroll and shows on the drawing.
- **Material palette**: shown as real texture swatches (Cedar, Linea Oblique, Brick, Concrete, Timber).
- **Client quote**: shown as a feature quote on that home's page.
