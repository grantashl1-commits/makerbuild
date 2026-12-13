// Shared content shapes. The bundled content (./site.ts) and the Sanity CMS
// queries (src/lib/cms.ts) both resolve to these types, so components never
// need to know where content came from.

export type Media = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export type VideoMedia = {
  src: string;
  poster?: string;
  caption?: string;
};

export type Award = {
  id: string;
  year: number;
  programme: string; // e.g. Registered Master Builders House of the Year
  region?: string;
  level: "Gold" | "Silver" | "Bronze" | "Category Winner" | "Supreme" | "National Top 100";
  category?: string;
  projectSlug?: string;
  projectName: string;
};

export type GalleryRow =
  | { layout: "full"; images: [Media] }
  | { layout: "pair"; images: [Media, Media] }
  | { layout: "offset"; images: [Media, Media] }
  | { layout: "trio"; images: [Media, Media, Media] };

export const SUBURBS = ["Kinloch", "Acacia Bay", "Taupō", "Wharewaka", "Rainbow Point", "Tūrangi"] as const;
export type Suburb = (typeof SUBURBS)[number];

export const MATERIALS = ["Cedar", "Linea Oblique", "Brick", "Concrete", "Timber"] as const;
export type Material = (typeof MATERIALS)[number];

/** One line on a spec sheet, e.g. "Benchtops" / "20 mm stone in a honed finish" / "Supplied by ...". */
export type SpecItem = { item: string; product?: string; supplier?: string };
export type SpecGroup = { title: string; items: SpecItem[] };
/**
 * Show-home style spec sheet: the selections behind a finished home.
 * Only published once the homeowners are happy for them to be shown.
 */
export type ProjectSpec = {
  bedrooms?: number;
  bathrooms?: number;
  living?: number;
  garaging?: number;
  areas?: { label: string; m2?: number }[];
  floorPlan?: Media;
  groups?: SpecGroup[];
};

export type Project = {
  slug: string;
  /** Drives the projects filters. */
  category: "new-build" | "renovation";
  /** Suburb-level only (never an exact address); shown as the location label. */
  suburb?: Suburb;
  sizeM2?: number;
  materials?: Material[];
  quote?: string;
  quoteAuthor?: string;
  name: string;
  location: string;
  year?: string;
  type: string;
  status: "Completed" | "Under construction" | "Coming soon";
  summary: string;
  body: string[];
  facts: { label: string; value: string }[];
  hero: Media;
  heroVideo?: VideoMedia;
  cover: Media;
  gallery: GalleryRow[];
  video?: VideoMedia;
  awardIds: string[];
  featured?: boolean;
  spec?: ProjectSpec;
  /** Internal note shown nowhere on the site: what still needs client confirmation. */
  todo?: string;
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photo: Media;
};

export type Testimonial = {
  quote: string;
  author: string;
  project?: string;
  image?: Media;
};

export type Service = {
  slug: string;
  title: string;
  lede: string;
  body: string;
  points: string[];
  image: Media;
  icon: "design" | "renovate";
};

export type ProcessStep = {
  title: string;
  body: string;
  video?: VideoMedia;
  image?: Media;
};

export type SiteSettings = {
  name: string;
  tagline: string;
  description: string;
  email: string;
  phone: string;
  phoneHref: string;
  postal: string;
  area: string;
  facebook: string;
  facebookFollowers: string;
  instagram: string;
  instagramHandle: string;
};
