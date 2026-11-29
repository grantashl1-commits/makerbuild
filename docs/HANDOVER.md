# Handover notes

## Photo-to-project matching (checked against the client's Facebook PDF)

| Project | Confirmed from captions | Still to confirm |
| --- | --- | --- |
| **Lacebark**, Kinloch | Finished Sept 2020; cedar and Linea Oblique vertical weatherboards; triple pavilion; designer Project Zero Architecture; photos by Joel McDowell. Covers the dusk gable shot, the living room with lake view and the pavilion row. | - |
| **The Fairways Showhome**, 14 The Fairways | Showhome open by appointment (Nov 2021); kitchen photo fb26; photos by Joel McDowell | Designer credit |
| **Courtyard Lake House**, Kinloch | Object Office Architects (Mt Maunganui); site started March 2025; render fb08; foundations fb07; brick and timber exterior fb03 (Nov 2025) | fb61 (brick corner window) looks like the same house but isn't captioned. Need finished photos. |
| **Acacia Bay** | Render Sept 2023 (fb14); framing July 2024 (fb10); handover Dec 2024 (fb09) | Finished photos, designer |
| **Karaka Place**, Kinloch | Build photo April 2019 (fb62) | The brick-and-cedar sunset photo from the old site is not confirmed as Karaka Place |
| **Lakeside Residence** (drone video) | Not in the PDF | Name and location. It may be the **Seven Oaks, Kinloch** build (ground broken Oct 2021) |
| **Pergola + Pool** | Not in the PDF | Name. The aerial pool photo is a Joel McDowell shot and may belong to another project |

Other caption facts now used on the site:
- **Both** 2021 entries made the national Top 100, so the total is **6 awards**: 2 Gold, 2 category wins and 2 Top 100.
- **Andy Todd** became a part owner and Director alongside Aaron in March 2025. He has been with Maker Build since 2018.
- **Coop** joined as an apprentice in October.
- **Team trips:** crew members spent summers at Camp Awosting in Connecticut, USA (2023 and 2025). The team also had a night out at Synthony in Auckland (2022).
- **Builds used only as process photos:** Te Kowhai (2019) and Seven Oaks (2021).
- **"Highland"** has been removed. The render I had used for it is actually the Courtyard Lake House.

Team headshots: Aaron and Kyly are certain. Andy, Josh, Cam and James were matched by best guess from the bios, so confirm them, and get a proper headshot for Coop.

## Textures

- **Wood grain**: `public/media/brand/woodgrain.jpg` is a seamless tile sampled from the charred board behind the logo. It's used on the intro screen, the menu, the footer, the "How we build" sections and the page transitions (`woodgrain` utility in `globals.css`).
- **Concrete**: `public/media/brand/concrete.jpg` (`concrete` utility) is used on the awards, careers and call-to-action panels.

## Accounts + handing over to the client

The client should own every account, and you should be invited into each one. That way they never depend on your personal accounts, and you can step away cleanly.

1. **Domain / email**: stays with the client (makerbuild.co.nz).
2. **GitHub**: build in `grantashl1-commits/makerbuild` now. On sign-off, either
   - transfer the repo (Settings → General → Transfer ownership) to a GitHub account or organisation the client owns, and have them add you as a collaborator, or
   - keep it in your account if you're on a maintenance retainer. Vercel only needs read access.
3. **Vercel** hosts the actual website. Sanity hosts only the editor, not the site.
   - Create the Vercel account in the client's name and import the repo there. If you start the project in your own Vercel team, you can transfer the project to theirs later.
   - Vercel's free Hobby plan is for non-commercial use, so a business site should be on Pro. Free alternatives that permit commercial sites include Netlify and Cloudflare. The site is standard Next.js and runs on any of them. Check each provider's current terms.
4. **Sanity**: create the project in a Sanity organisation the client owns, or create it in yours and transfer it to theirs at handover (sanity.io/manage → project settings). Invite Aaron and Kyly as Editors and yourself as Administrator. The free plan covers this.
5. **Resend**: create the account in the client's name, verify makerbuild.co.nz and add the API key to the hosting environment variables.
6. **Supabase is not needed.** Enquiries are emailed via Resend and saved in the Studio under **Enquiries** when `SANITY_API_WRITE_TOKEN` is set on the server. Supabase support is still in the code (`supabase/migrations`) in case the client ever wants it, on their own free account.

## Contact form

`POST /api/contact` does three things:
- emails `CONTACT_TO_EMAIL` via Resend
- saves the enquiry to Sanity, if a write token is set
- saves it to Supabase, if configured

With none of these configured it accepts the enquiry and logs it, which suits a demo. `CONTACT_FROM_EMAIL` must be on a domain verified in Resend.
