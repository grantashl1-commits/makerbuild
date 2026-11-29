# Handover notes

## Still to confirm with the client

- **Project names and photo matching.** Photos were grouped into projects by eye.
  Check them against the Facebook screenshot PDF. Each project's `todo` note in
  `src/content/site.ts` says what needs checking.
  - *Lacebark* (Kinloch): the cedar and dark-clad gabled pavilions.
  - *The Fairways Showhome*: the Builders Own Home from the award video. The designer
    credit "Project Zero Architecture" was read off the awards-night screen (fb32), so verify it.
  - *Lakeside Residence*: placeholder name for the home in the drone hero video.
  - *The Courtyard House*, *Brick + Cedar*: placeholder names.
  - *Highland*: listed on ArchiPro as "coming soon"; the render (fb08) may not be Highland.
- **Team headshots.** Aaron and Kyly are certain. Andy, Josh, Cam and James were
  matched by best guess from the bios.
- **Bios** are verbatim from the current site and date from 2024.
- **High-res imagery.** Most Facebook images are 414px, so swap in originals via the Studio.
- **Videos.** These are the Facebook exports, with music stripped. Replace them with
  originals when available. The time-lapses are 400px wide.

## Awards (researched)

2021 Registered Master Builders House of the Year, Bay of Plenty & Central Plateau:
- Lacebark: Gold, plus Category Winner for New Home $1M–$1.5M, plus National Top 100
- Fairways Showhome (14 The Fairways, Kinloch): Gold, plus Category Winner for Builders Own Home

Sources: ArchiPro project and profile pages (which list 5 awards), the Bayleys listing for
32 Lacebark Drive, SunLive and Stuff regional results coverage, and the Facebook photos.
No later awards were found. Ask the client whether they've entered since 2021.

Press: *House of the Year: Inspiring Homes* ("The wide view yonder") and UNO magazine.

## Contact form

`POST /api/contact`. It emails `CONTACT_TO_EMAIL` via Resend and, optionally, stores the
enquiry in Supabase. Run `supabase/migrations/…_enquiries.sql`, then set `SUPABASE_URL` and
`SUPABASE_SERVICE_ROLE_KEY`. With neither configured, it accepts the enquiry and logs it, which suits a demo.
`CONTACT_FROM_EMAIL` must be on a domain verified in Resend (makerbuild.co.nz).
