// Content access layer.
//
// When NEXT_PUBLIC_SANITY_PROJECT_ID is set, content is read from Sanity
// (what the client edits in /studio). Otherwise it falls back to the bundled
// content in src/content/site.ts, so the site always renders - handy for the
// demo, local development, and as a safety net if Sanity is unreachable.

import { createClient, type QueryParams } from "next-sanity";
import * as local from "@/content/site";
import type { Award, Media, Project, Service, SiteSettings, TeamMember, Testimonial } from "@/content/types";


const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-10-01";

export const sanityEnabled = Boolean(projectId);

const client = sanityEnabled ? createClient({ projectId, dataset, apiVersion, useCdn: true, perspective: "published" }) : null;

async function query<T>(groq: string, params: QueryParams = {}): Promise<T | null> {
  if (!client) return null;
  try {
    return await client.fetch<T>(groq, params, { next: { revalidate: 60, tags: ["sanity"] } });
  } catch (err) {
    console.error("[cms] Sanity query failed, using bundled content", err);
    return null;
  }
}

// ---- GROQ projections that resolve to our shared types ----
const image = (f: string) =>
  `${f}{ "src": asset->url, "alt": coalesce(alt, ""), "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height }`;
const video = (f: string) => `${f}{ "src": file.asset->url, "poster": poster.asset->url, caption }`;

const projectFields = `
  "slug": slug.current, name, location, year, type, "category": coalesce(category, "new-build"), suburb, sizeM2, materials, quote, quoteAuthor,
  status, featured, summary, body,
  facts[]{label, value},
  ${image("hero")}, ${image("cover")}, ${video("heroVideo")}, ${video("video")},
  gallery[]{ layout, ${image("images[]")} },
  "awardIds": awards[]->_id,
  "spec": select(showSpec == true => spec{
    bedrooms, bathrooms, living, garaging, areas[]{label, m2}, ${image("floorPlan")},
    groups[]{title, items[]{item, product, supplier}}
  }),
  todo
`;

export async function getSettings(): Promise<SiteSettings> {
  return (await query<SiteSettings>(`*[_type=="siteSettings"][0]{name, tagline, description, email, phone, phoneHref, postal, area, facebook, facebookFollowers, instagram, instagramHandle}`)) ?? local.settings;
}

export async function getProjects(): Promise<Project[]> {
  const r = await query<Project[]>(`*[_type=="project"] | order(order asc, _createdAt desc){${projectFields}}`);
  return r?.length ? r : local.projects;
}

export async function getProject(slug: string): Promise<Project | undefined> {
  const r = await query<Project>(`*[_type=="project" && slug.current==$slug][0]{${projectFields}}`, { slug });
  return r ?? local.projects.find((p) => p.slug === slug);
}

export async function getAwards(): Promise<Award[]> {
  const r = await query<Award[]>(
    `*[_type=="award"] | order(year desc){ "id": _id, year, programme, region, level, category, "projectSlug": project->slug.current, "projectName": coalesce(project->name, projectName) }`
  );
  return r?.length ? r : local.awards;
}

export async function getTeam(): Promise<TeamMember[]> {
  const r = await query<TeamMember[]>(`*[_type=="teamMember"] | order(order asc){ name, role, bio, ${image("photo")} }`);
  return r?.length ? r : local.team;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const r = await query<Testimonial[]>(`*[_type=="testimonial"] | order(_createdAt desc){ quote, author, project, ${image("image")} }`);
  return r?.length ? r : local.testimonials;
}

export async function getServices(): Promise<Service[]> {
  const r = await query<Service[]>(`*[_type=="service"] | order(order asc){ "slug": slug.current, title, lede, body, points, icon, ${image("image")} }`);
  return r?.length ? r : local.services;
}

type PhotoSetKey = "life" | "awardNight" | "press" | "onSite";
export async function getPhotoSet(key: PhotoSetKey): Promise<Media[]> {
  const r = await query<{ images: Media[] }>(`*[_type=="photoSet" && key==$key][0]{ ${image("images[]")} }`, { key });
  return r?.images?.length ? r.images : local[key];
}

export async function getCopy() {
  const r = await query<Partial<typeof local.copy>>(
    `*[_type=="pageCopy"][0]{ home, about{ title, story, familyCaption, ${image("teamBanner")}, ${image("familyPhoto")} } }`
  );
  return {
    home: { ...local.copy.home, ...(r?.home ?? {}) },
    about: {
      ...local.copy.about,
      ...Object.fromEntries(Object.entries(r?.about ?? {}).filter(([, v]) => v != null && !(typeof v === "object" && !Array.isArray(v) && !(v as { src?: string }).src))),
    } as typeof local.copy.about,
  };
}

export async function getVideos() {
  type V = typeof local.videos;
  const as = (alias: keyof V, field: string) => `"${alias}": ${field}{ "src": file.asset->url, "poster": poster.asset->url, caption }`;
  const r = await query<Partial<V>>(
    `*[_type=="siteSettings"][0]{ ${as("homeHero", "heroVideo")}, ${as("awardHome", "awardVideo")}, ${as("timelapseA", "timelapseVideo")}, ${as("onSite", "processVideo")}, ${as("skydive", "teamVideo")} }`
  );
  const merged = { ...local.videos };
  if (r) for (const k of Object.keys(r) as (keyof V)[]) if (r[k]?.src) merged[k] = { ...local.videos[k], ...r[k]! };
  return merged;
}
