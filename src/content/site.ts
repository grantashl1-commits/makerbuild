// Bundled content for the Maker Build site.
//
// Copy is taken from the current makerbuild.co.nz site and the Maker Build
// Facebook page. Award details come from public Master Builders coverage
// (2021 Bay of Plenty & Central Plateau regional results, ArchiPro and Bayleys
// listings). Anything marked `todo` still needs confirming with the client.
//
// Once Sanity is connected (see docs/CMS.md) this file becomes the seed data
// and the fallback; editors change everything in the Studio at /studio.

import manifest from "./media-manifest.json";
import type {
  Award,
  Media,
  ProcessStep,
  Project,
  Service,
  SiteSettings,
  TeamMember,
  Testimonial,
  VideoMedia,
} from "./types";

const dims = manifest as unknown as Record<string, [number, number]>;

export function img(src: string, alt: string): Media {
  const d = dims[src];
  return { src, alt, width: d?.[0], height: d?.[1] };
}

const v = (name: string, caption?: string): VideoMedia => ({
  src: `/media/video/${name}.mp4`,
  poster: `/media/video/${name}.jpg`,
  caption,
});

export const settings: SiteSettings = {
  name: "Maker Build",
  tagline: "Award-winning, family-owned builders in Kinloch.",
  description:
    "Award-winning, family-owned builders based in Kinloch, serving the wider Taupō area. Design and build new homes, renovations, alterations and additions.",
  email: "info@makerbuild.co.nz",
  phone: "027 812 4902",
  phoneHref: "+64278124902",
  postal: "PO Box 1519, Taupō",
  area: "Kinloch + the wider Taupō district",
  facebook: "https://www.facebook.com/hellomakerbuild/",
  facebookFollowers: "1.1K",
  instagram: "https://www.instagram.com/maker_build_nz/",
  instagramHandle: "@maker_build_nz",
};

export const videos = {
  hero: v("hero-residence", "Lakeside residence, Lake Taupō"),
  homeHero: v("hero-fairways", "The Fairways Showhome, Builders Own Home: 2021 House of the Year Gold"),
  awardHome: v("award-home-tour", "Builders Own Home, 2021 House of the Year Gold"),
  timelapseA: v("timelapse-frame-a", "Wall framing going up, Kinloch"),
  timelapseB: v("timelapse-frame-b", "From slab to frame in a day"),
  onSite: v("on-site-process", "On site with the Maker Build team"),
  skydive: v("team-skydive", "Team Summer Olympics, event one"),
};

export const awards: Award[] = [
  {
    id: "2021-lacebark-gold",
    year: 2021,
    programme: "Registered Master Builders House of the Year",
    region: "Bay of Plenty & Central Plateau",
    level: "Gold",
    category: "New Home $1M – $1.5M",
    projectSlug: "lacebark",
    projectName: "Lacebark",
  },
  {
    id: "2021-lacebark-category",
    year: 2021,
    programme: "Registered Master Builders House of the Year",
    region: "Bay of Plenty & Central Plateau",
    level: "Category Winner",
    category: "New Home $1M – $1.5M",
    projectSlug: "lacebark",
    projectName: "Lacebark",
  },
  {
    id: "2021-lacebark-top100",
    year: 2021,
    programme: "Registered Master Builders House of the Year",
    region: "National",
    level: "National Top 100",
    projectSlug: "lacebark",
    projectName: "Lacebark",
  },
  {
    id: "2021-fairways-gold",
    year: 2021,
    programme: "Registered Master Builders House of the Year",
    region: "Bay of Plenty & Central Plateau",
    level: "Gold",
    category: "Builders Own Home",
    projectSlug: "the-fairways",
    projectName: "The Fairways Showhome",
  },
  {
    id: "2021-fairways-category",
    year: 2021,
    programme: "Registered Master Builders House of the Year",
    region: "Bay of Plenty & Central Plateau",
    level: "Category Winner",
    category: "Builders Own Home",
    projectSlug: "the-fairways",
    projectName: "The Fairways Showhome",
  },
  {
    id: "2021-fairways-top100",
    year: 2021,
    programme: "Registered Master Builders House of the Year",
    region: "National",
    level: "National Top 100",
    projectSlug: "the-fairways",
    projectName: "The Fairways Showhome",
  },
];

export const projects: Project[] = [
  {
    slug: "lacebark",
    category: "new-build",
    suburb: "Kinloch",
    sizeM2: 330,
    materials: ["Cedar", "Linea Oblique"],
    name: "Lacebark",
    location: "Kinloch, Taupō",
    year: "2020",
    type: "New build",
    status: "Completed",
    featured: true,
    summary:
      "A 330 m² home of three gabled pavilions on the edge of Kinloch Village, set out to frame views across Lake Taupō to Mount Ruapehu.",
    body: [
      "Lacebark is three gabled pavilions laid along the land, each one turned to take in the light and the long view across Lake Taupō to Mount Ruapehu.",
      "Designed by Project Zero Architecture and completed in September 2020, it is clad in cedar and Linea Oblique vertical weatherboards. Cedar brings warmth to the entry and living pavilions, while the dark vertical cladding keeps each form crisp against the landscape. Inside, full-height glazing fills the gable ends, a central fireplace anchors the living pavilion, and the living spaces open straight onto the lawn.",
      "At the 2021 Registered Master Builders House of the Year, Lacebark won a Gold Award and the New Home $1M – $1.5M category, and was named in the national Top 100. It also appears in House of the Year: Inspiring Homes as 'The wide view yonder'.",
    ],
    facts: [
      { label: "Location", value: "Kinloch, Taupō" },
      { label: "Size", value: "330 m²" },
      { label: "Designer", value: "Project Zero Architecture" },
      { label: "Form", value: "Triple pavilion, gabled" },
      { label: "Exterior", value: "Cedar + Linea Oblique vertical weatherboards" },
      { label: "Photography", value: "Joel McDowell" },
      { label: "Outlook", value: "Lake Taupō + Mount Ruapehu" },
    ],
    hero: img("/media/projects/lacebark/02.jpg", "Lacebark at dusk, its glazed gable glowing from inside"),
    cover: img("/media/projects/lacebark/01.jpg", "Lacebark's cedar and dark-clad gabled pavilions at dusk"),
    gallery: [
      { layout: "full", images: [img("/media/projects/lacebark/01.jpg", "The row of gabled pavilions at last light")] },
      {
        layout: "offset",
        images: [
          img("/media/projects/lacebark/03.jpg", "Living pavilion with full-height gable glazing and fireplace"),
          img("/media/projects/lacebark/fb48.jpg", "Dark-clad gable lit from within"),
        ],
      },
      {
        layout: "trio",
        images: [
          img("/media/projects/lacebark/fb51.jpg", "Living room looking out to the lake"),
          img("/media/projects/lacebark/fb52.jpg", "Aerial view of the pavilions"),
          img("/media/projects/lacebark/04.jpg", "Pavilions across the paddock at dusk"),
        ],
      },
      { layout: "full", images: [img("/media/projects/lacebark/02.jpg", "Glazed gable and terrace at night")] },
    ],
    awardIds: ["2021-lacebark-gold", "2021-lacebark-category", "2021-lacebark-top100"],
    todo: "Confirmed from Facebook captions (designer, cladding, photographer, Sept 2020 completion).",
  },
  {
    slug: "the-fairways",
    category: "new-build",
    suburb: "Kinloch",
    name: "The Fairways Showhome",
    location: "The Fairways, Kinloch",
    year: "2021",
    type: "Builders own home",
    status: "Completed",
    featured: true,
    summary:
      "Our own showhome on The Fairways in Kinloch, awarded Gold and the Builders Own Home category at the 2021 House of the Year.",
    body: [
      "Set on The Fairways, the subdivision wrapped around New Zealand's only Jack Nicklaus-designed golf course, this is the home we built to show the standard we work to.",
      "Crisp white forms sit against dark and cedar cladding, and decks step out onto the landscape. Inside, the material palette is restrained: timber, matte black and soft stone, with joinery by Palazzo Kitchens, a butler's pantry, and a laundry and mudroom planned for everyday use.",
      "In July 2021 it won a Gold Award and the regional Builders Own Home category at the Registered Master Builders House of the Year, and was named in the national Top 100.",
    ],
    facts: [
      { label: "Location", value: "The Fairways, Kinloch" },
      { label: "Type", value: "Builders own home / showhome" },
      { label: "Kitchen", value: "Palazzo Kitchens" },
      { label: "Photography", value: "Joel McDowell" },
      { label: "Completed", value: "2021" },
    ],
    hero: img("/media/projects/fairways/01.jpg", "Aerial view of The Fairways showhome among poplars"),
    heroVideo: videos.awardHome,
    cover: img("/media/projects/fairways/02.jpg", "Dining space with timber feature wall and black kitchen"),
    gallery: [
      {
        layout: "pair",
        images: [
          img("/media/projects/fairways/v2.jpg", "Kitchen with black cabinetry and stone benchtop"),
          img("/media/projects/fairways/v3.jpg", "Open-plan living and dining"),
        ],
      },
      { layout: "full", images: [img("/media/projects/fairways/02.jpg", "Dining space with timber feature wall")] },
      {
        layout: "trio",
        images: [
          img("/media/projects/fairways/v5.jpg", "Bathroom with freestanding bath and timber vanity"),
          img("/media/projects/fairways/v7.jpg", "Ensuite with dark tiled wall"),
          img("/media/projects/fairways/fb45.jpg", "Laundry and mudroom with timber bench"),
        ],
      },
      { layout: "full", images: [img("/media/projects/fairways/fb26.jpg", "Kitchen joinery detail with timber and black cabinetry")] },
      {
        layout: "offset",
        images: [
          img("/media/projects/fairways/fb46.jpg", "The showhome from above"),
          img("/media/projects/fairways/fb44.jpg", "Window seat with timber surround"),
        ],
      },
    ],
    video: videos.awardHome,
    awardIds: ["2021-fairways-gold", "2021-fairways-category", "2021-fairways-top100"],
    todo: "Showhome at 14 The Fairways confirmed (kitchen post Nov 2021, photos Joel McDowell). Designer credit still TBC.",
  },
  {
    slug: "courtyard-lake-house",
    category: "new-build",
    suburb: "Kinloch",
    materials: ["Brick", "Timber"],
    name: "Courtyard Lake House",
    location: "Kinloch, Lake Taupō",
    year: "2025",
    type: "New build, architectural",
    status: "Completed",
    featured: true,
    summary:
      "An architectural home in Kinloch, designed with Mount Maunganui practice Object Office Architects and built in brick and timber around a sheltered courtyard.",
    body: [
      "Designed with Object Office Architects, the Courtyard Lake House pairs solid brick forms with warm timber, arranged around a courtyard that keeps outdoor living out of the wind.",
      "Work began on site in Kinloch in March 2025, with the foundations set above the lake. More of the finished home will be shown here soon.",
    ],
    facts: [
      { label: "Location", value: "Kinloch, Lake Taupō" },
      { label: "Architect", value: "Object Office Architects" },
      { label: "Exterior", value: "Brick + timber" },
      { label: "Started", value: "March 2025" },
    ],
    hero: img("/media/projects/courtyard-lake-house/fb03.jpg", "Brick and timber pavilion of the Courtyard Lake House at sunset"),
    cover: img("/media/projects/courtyard-lake-house/fb03.jpg", "Courtyard Lake House at sunset"),
    gallery: [
      {
        layout: "pair",
        images: [
          img("/media/projects/courtyard-lake-house/fb61.jpg", "Corner glazing reflecting the sunset"),
          img("/media/projects/courtyard-lake-house/render.jpg", "Object Office Architects' design for the Courtyard Lake House"),
        ],
      },
      { layout: "full", images: [img("/media/projects/courtyard-lake-house/site.jpg", "Foundations going in above Lake Taupō, March 2025")] },
    ],
    awardIds: [],
    todo: "fb03 + fb08 + fb07 confirmed from Facebook captions. fb61 (corner window) looks like the same brick home but isn't captioned. Need finished photography.",
  },
  {
    slug: "acacia-bay",
    category: "new-build",
    suburb: "Acacia Bay",
    name: "Acacia Bay",
    location: "Acacia Bay, Taupō",
    year: "2024",
    type: "New build",
    status: "Completed",
    summary:
      "A low, dark-clad home with cedar accents, built from the ground up in Acacia Bay and handed over in time for Christmas 2024.",
    body: [
      "This home began as a render in September 2023, was framed up in July 2024, and was handed over to its owners in December 2024.",
      "Long, low forms in dark cladding, picked out in cedar, sit quietly into the hillside, with a generous garage and entry wing.",
    ],
    facts: [
      { label: "Location", value: "Acacia Bay, Taupō" },
      { label: "Handover", value: "December 2024" },
    ],
    hero: img("/media/projects/acacia-bay/handover.jpg", "The Acacia Bay home at handover"),
    cover: img("/media/projects/acacia-bay/handover.jpg", "The Acacia Bay home at handover"),
    gallery: [
      {
        layout: "pair",
        images: [
          img("/media/projects/acacia-bay/render.jpg", "Concept render, September 2023"),
          img("/media/projects/acacia-bay/frame.jpg", "Framing up in July 2024"),
        ],
      },
    ],
    awardIds: [],
    todo: "Confirmed from Facebook captions. Need finished photography + designer credit.",
  },
  {
    slug: "lakeside",
    category: "new-build",
    name: "Lakeside Residence",
    location: "Lake Taupō",
    type: "New build",
    status: "Completed",
    summary:
      "A two-storey family home in dark standing-seam cladding, wrapped around a sheltered pool courtyard above the lake.",
    body: [
      "Sharp gabled forms in dark metal cladding wrap a private pool courtyard, closed to the street and open to the lake.",
      "Inside, the palette turns warm: timber batten screens, tactile tiling and soft natural light, with a gallery stair that ties the two levels together.",
    ],
    facts: [
      { label: "Location", value: "Lake Taupō" },
      { label: "Type", value: "New build, two storey" },
      { label: "Features", value: "Pool courtyard, gallery stair" },
    ],
    hero: img("/media/projects/lakeside/v1.jpg", "Aerial view of the lakeside residence and pool courtyard"),
    heroVideo: videos.hero,
    cover: img("/media/projects/lakeside/v3.jpg", "Pool courtyard from above"),
    gallery: [
      { layout: "full", images: [img("/media/projects/lakeside/v8.jpg", "The residence set in its street, from the air")] },
      {
        layout: "pair",
        images: [
          img("/media/projects/lakeside/v4.jpg", "Kitchen with timber batten screen"),
          img("/media/projects/lakeside/v6.jpg", "Living room opening to the garden"),
        ],
      },
      {
        layout: "offset",
        images: [
          img("/media/projects/lakeside/v3.jpg", "Pool courtyard"),
          img("/media/projects/lakeside/v5.jpg", "Hallway with frameless glazing"),
        ],
      },
      { layout: "full", images: [img("/media/projects/lakeside/v9.jpg", "Looking out across Lake Taupō")] },
    ],
    video: videos.hero,
    awardIds: [],
    todo: "Not in the Facebook PDF: name + location still TBC (stills come from the drone video). Possibly the 'Seven Oaks, Kinloch' build (Oct 2021) - ask the client.",
  },
  {
    slug: "karaka-place",
    category: "new-build",
    suburb: "Kinloch",
    name: "Karaka Place",
    location: "Kinloch",
    year: "2019",
    type: "New build",
    status: "Completed",
    summary: "A Kinloch home in brick and dark vertical cladding, closed in eight weeks after the floor went down.",
    body: [
      "Eight weeks after the floor went down, Karaka Place was already showing its finished form, with the team making the most of a fine autumn in 2019.",
    ],
    facts: [
      { label: "Location", value: "Kinloch" },
      { label: "Built", value: "2019" },
    ],
    hero: img("/media/projects/karaka-place/build.jpg", "Karaka Place nearing completion in autumn 2019"),
    cover: img("/media/projects/karaka-place/build.jpg", "Karaka Place nearing completion"),
    gallery: [{ layout: "full", images: [img("/media/projects/karaka-place/sunset.jpg", "Brick and cedar at sunset")] }],
    awardIds: [],
    todo: "fb62 confirmed as Karaka Place. The sunset photo (old website TESB8658) is NOT confirmed as Karaka Place - check with client or move it.",
  },
  {
    slug: "pergola-pool",
    category: "renovation",
    name: "Pergola + Pool",
    location: "Taupō district",
    type: "Outdoor living",
    status: "Completed",
    summary:
      "An outdoor room built for long Taupō summers: a black pergola, an outdoor fireplace lounge and a pool wrapped in hardwood decking.",
    body: [
      "Outdoor living, treated as another room of the house: a black pergola frames a garden walk through to an outdoor fireplace lounge.",
      "Hardwood decking wraps the pool and leads straight back to the living spaces, finished to the same standard as the interiors.",
    ],
    facts: [
      { label: "Scope", value: "Landscape structures + outdoor living" },
      { label: "Features", value: "Pergola, outdoor fireplace, pool deck" },
    ],
    hero: img("/media/projects/pergola/01.jpg", "Black pergola leading to an outdoor fireplace lounge"),
    cover: img("/media/projects/pergola/02.jpg", "Aerial view of a pool framed in hardwood decking"),
    gallery: [
      { layout: "full", images: [img("/media/projects/pergola/01.jpg", "The pergola walk")] },
      {
        layout: "pair",
        images: [
          img("/media/projects/pergola/02.jpg", "Pool and deck from above"),
          img("/media/projects/pergola/fb64.jpg", "Outdoor lounge with fireplace"),
        ],
      },
    ],
    awardIds: [],
    todo: "Not in the Facebook PDF: project name TBC. Aerial pool shot is by Joel McDowell (JM filename) - may belong to another project.",
  },
];

export const services: Service[] = [
  {
    slug: "design-build",
    title: "Design + Build",
    lede: "A new home, from bare land to handover.",
    body:
      "We work alongside local architectural designers and architects to design and build your home from scratch, giving pricing and buildability advice while the plans are drawn, so you know what the design will take to build before it is finalised. Already have plans? We will build from them. Either way, you can be as involved as you choose.",
    points: [
      "Introductions to local designers + architects we trust",
      "Pricing and buildability advice as the plans develop",
      "Your own plans, taken through to a finished home",
      "As involved as you choose, start to finish",
    ],
    image: img("/media/projects/lacebark/03.jpg", "Living pavilion with full-height glazing"),
    icon: "design",
  },
  {
    slug: "renovation",
    title: "Renovation + Alteration + Addition",
    lede: "Your existing home, extended, altered or reworked throughout.",
    body:
      "Whether you are adding on, reworking a kitchen or changing the whole house, we take on any change to your existing home, with the same team and the same standard of finish as our new builds.",
    points: [
      "Additions and extensions",
      "Kitchen, bathroom + interior alterations",
      "Whole-home renovations",
      "Outdoor living, decks + pergolas",
    ],
    image: img("/media/projects/pergola/01.jpg", "Black pergola and outdoor lounge"),
    icon: "renovate",
  },
];

export const process: ProcessStep[] = [
  {
    title: "Brief and budget",
    body: "We start with your site, your brief and your budget, and give you a straight answer on what is achievable and what it will take to build.",
    image: img("/media/team/group-2.jpg", "The Maker Build team by the lake"),
  },
  {
    title: "Design with the build in mind",
    body: "We bring in local architectural designers and architects, or work from your existing plans. Either way, we give pricing and buildability advice while the plans are still on paper, so cost and construction are understood before the drawings are final.",
    image: img("/media/projects/courtyard-lake-house/render.jpg", "Architectural design for the Courtyard Lake House"),
  },
  {
    title: "Our own team on site",
    body: "Our own LBP-qualified builders run your site, from slab and frame through to the last length of trim, and you are kept informed at every stage of the programme.",
    video: videos.timelapseA,
  },
  {
    title: "Handover, and after you move in",
    body: "We walk through the completed home with you, finish by finish, before the keys change hands, and we remain close by after you move in. The measure of every project is simple: would you recommend us?",
    image: img("/media/projects/lacebark/02.jpg", "Finished home glowing at dusk"),
  },
];

export const team: TeamMember[] = [
  {
    name: "Aaron Haynes",
    role: "Owner + Director",
    bio: "Aaron is a Licensed Building Practitioner and leads every Maker Build site. He brings a close interest in good design and an exacting eye for finishing. His measure of a job is simple: a home built properly, and a client glad to recommend the experience.",
    photo: img("/media/team/aaron.jpg", "Aaron Haynes"),
  },
  {
    name: "Kyly Haynes",
    role: "Owner, Contracts + Interiors",
    bio: "Kyly runs the Maker Build office and is your main contact for building contracts, accounts, and health and safety. She also leads our interior design, helping you bring the finishes, fixtures and colours of your home together.",
    photo: img("/media/team/kyly.jpg", "Kyly Haynes"),
  },
  {
    name: "Andy Todd",
    role: "Director + Site Foreman",
    bio: "Andy joined Maker Build in 2018 and became a part owner and Director alongside Aaron in March 2025. As one of our two Site Foremen, he keeps each build organised, on programme and finished to the Maker Build standard. Away from site, he rides motocross.",
    photo: img("/media/team/andy.jpg", "Andy Todd"),
  },
  {
    name: "Josh Plumridge",
    role: "Qualified Builder",
    bio: "Josh trained and worked as a chef before coming to building, completed his qualification in record time, and now works across every stage of our builds as a qualified builder.",
    photo: img("/media/team/josh.jpg", "Josh Plumridge"),
  },
  {
    name: "Cam Reynolds",
    role: "Qualified Builder",
    bio: "Cam left a career as a professional scooter rider for the building trade, and is now a qualified builder on the Maker Build team.",
    photo: img("/media/team/cam.jpg", "Cam Reynolds"),
  },
  {
    name: "James Gurnell",
    role: "Final Year Apprentice",
    bio: "James came to building as an adult apprentice after time spent travelling. Now in the final year of his apprenticeship, he has taken to the trade naturally and is gaining experience across every stage of our builds.",
    photo: img("/media/team/james.jpg", "James Gurnell"),
  },
  {
    name: "Coop",
    role: "Apprentice",
    bio: "Coop is the newest member of the team, learning the trade on our Kinloch sites.",
    photo: img("/media/team/coop.jpg", "Coop, Maker Build apprentice, on site in Kinloch"),
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Maker Build have been awesome from the outset right through to the completion of our build. Their team has a positive 'can do' attitude, they complete extremely high quality work and had a solution to every challenge we faced in the current build environment. We highly recommend Aaron, Kyly and the Maker Build team for your next project.",
    author: "Thompson Build",
    image: img("/media/brand/testimonial-thompson.jpg", "Thompson Build testimonial as posted on Facebook"),
  },
];

export const life: Media[] = [
  img("/media/life/fb05.jpg", "The crew at Camp Awosting, Connecticut, summer 2025"),
  img("/media/life/fb17.jpg", "Team night out at Synthony, Auckland, 2022"),
  img("/media/life/fb49.jpg", "Aaron, Kyly and family, Christmas 2020"),
  img("/media/life/fb21.jpg", "Team dinner"),
  img("/media/life/fb15.jpg", "Three of the crew at summer camp in Connecticut, 2023"),
  img("/media/life/fb58.jpg", "Morning tea delivered to site"),
  img("/media/life/fb60.jpg", "The local junior league team in Maker Build sponsored kits"),
  img("/media/life/fb65.jpg", "The Kinloch Beach Library and Toy Shed, sponsored by Maker Build"),
  img("/media/life/fb12.jpg", "Aaron in a star-spangled vest"),
  img("/media/life/fb11.jpg", "Setting out a new build in Kinloch"),
  img("/media/life/fb16.jpg", "The Maker Build team"),
  img("/media/life/fb06.jpg", "Aaron and Andy, co-directors since March 2025"),
];

export const awardNight: Media[] = [
  img("/media/awards/fb35.jpg", "Maker Build on the big screen at the 2021 House of the Year awards"),
  img("/media/awards/fb33.jpg", "Accepting the House of the Year award on stage"),
  img("/media/awards/fb36.jpg", "The awards night crowd"),
  img("/media/awards/fb40.jpg", "The team with their certificates"),
  img("/media/awards/fb38.jpg", "Celebrating at the table"),
  img("/media/awards/fb29.jpg", "We're in the Top 100"),
];

export const press: Media[] = [
  img("/media/press/fb22.jpg", "The UNO magazine feature and cover"),
  img("/media/press/fb24.jpg", "'Family first' feature spread in UNO magazine"),
  img("/media/press/fb20.jpg", "'The wide view yonder' in House of the Year: Inspiring Homes"),
  img("/media/press/fb23.jpg", "Inside the feature, with the team photo"),
];

export const onSite: Media[] = [
  img("/media/process/fb27.jpg", "Breaking ground at Seven Oaks, Kinloch, October 2021"),
  img("/media/process/fb10.jpg", "The Acacia Bay build taking shape, July 2024"),
  img("/media/process/fb07.jpg", "Foundations for the Courtyard Lake House, Kinloch"),
  img("/media/process/fb53.jpg", "The Maker Build vans on site"),
  img("/media/life/fb13.jpg", "The Maker Build team on site, end of 2023"),
  img("/media/process/fb59.jpg", "Te Kowhai build: trusses and steelwork going in, August 2019"),
];

export const trustBadges = img(
  "/media/brand/trust-badges.jpg",
  "Licensed Building Practitioner, Registered Master Builders and BCITO Qualified Professionals"
);

export const concrete = img("/media/brand/concrete.jpg", "Board-formed concrete texture");

/** Editable page copy (headings, intros, banners). */
export const copy = {
  home: {
    heroEyebrow: "Kinloch / Lake Taupō / New Zealand",
    heroTitle: "Award-winning homes. Family built.",
    heroSub:
      "Maker Build is a family-owned builder based in Kinloch. We build new homes, renovations and additions across the wider Taupō area, each one led on site by our directors.",
    intro:
      "Aaron and Kyly Haynes run Maker Build the way they would want their own home built: straight answers, our own team on site, and finishes that hold up to close inspection. A new architectural home, a renovation or an addition is given the same LBP-qualified builders and the same attention to detail.",
    marquee: ["Award-winning", "Family owned", "Kinloch + Taupō"],
    awardsTitle: "Two homes entered. Two Gold awards.",
    awardsBody:
      "In 2021 we entered two homes in the Registered Master Builders House of the Year. Both won Gold, both won their category, and both were named in the national Top 100. Every home we build is held to that same standard, entered or not.",
  },
  about: {
    title: "Family owned. Kinloch made.",
    teamBanner: img("/media/team/crew-panorama.jpg", "The Maker Build team on the hill above Lake Taupō"),
    familyPhoto: img("/media/team/family.jpg", "Aaron and Kyly Haynes with their two kids"),
    familyCaption: "Aaron and Kyly, with their two children",
    story: [
      "Maker Build is owned by husband and wife Aaron and Kyly Haynes, joined as a Director in 2025 by Andy Todd, part of the team since 2018. Aaron leads the sites, Kyly runs the office, contracts and interiors, and Andy keeps the build programme on track as Site Foreman.",
      "We are based in Kinloch and build across the wider Taupō area. Because we live where we build, we are still close by long after handover, and every home we finish is one our neighbours will see.",
    ],
  },
};
