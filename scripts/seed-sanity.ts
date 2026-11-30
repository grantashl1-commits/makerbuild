/**
 * Loads all current site content (text, photos, videos) into Sanity so the
 * client starts with a fully populated Studio.
 *
 *   npm run seed:sanity
 *
 * Needs NEXT_PUBLIC_SANITY_PROJECT_ID (+ dataset) and SANITY_API_WRITE_TOKEN
 * (an Editor token from sanity.io/manage > API > Tokens) in .env.local.
 * Safe to re-run: documents use fixed IDs and are replaced.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import * as site from "../src/content/site";
import type { GalleryRow, Media, VideoMedia } from "../src/content/types";

const root = path.resolve(__dirname, "..");
const fileUrl = (publicPath: string) => pathToFileURL(path.join(root, "public", publicPath)).href;

let k = 0;
const key = () => `k${(k++).toString(36)}`;

const image = (m?: Media) => (m ? { _type: "image", _sanityAsset: `image@${fileUrl(m.src)}`, alt: m.alt } : undefined);
const imageItem = (m: Media) => ({ _key: key(), ...image(m) });
const video = (v?: VideoMedia) =>
  v
    ? {
        _type: "videoAsset",
        file: { _type: "file", _sanityAsset: `file@${fileUrl(v.src)}` },
        poster: v.poster ? { _type: "image", _sanityAsset: `image@${fileUrl(v.poster)}` } : undefined,
        caption: v.caption,
      }
    : undefined;
const row = (r: GalleryRow) => ({ _key: key(), _type: "galleryRow", layout: r.layout, images: r.images.map(imageItem) });

const docs: Record<string, unknown>[] = [];

docs.push({ _id: "siteSettings", _type: "siteSettings", ...site.settings,
  heroVideo: video(site.videos.homeHero), awardVideo: video(site.videos.awardHome), timelapseVideo: video(site.videos.timelapseA),
  processVideo: video(site.videos.onSite), teamVideo: video(site.videos.skydive) });

docs.push({ _id: "pageCopy", _type: "pageCopy", home: site.copy.home,
  about: { ...site.copy.about, teamBanner: image(site.copy.about.teamBanner), familyPhoto: image(site.copy.about.familyPhoto) } });

site.awards.forEach((a) =>
  docs.push({ _id: a.id, _type: "award", year: a.year, programme: a.programme, region: a.region, level: a.level, category: a.category,
    projectName: a.projectName, project: a.projectSlug ? { _type: "reference", _ref: `project-${a.projectSlug}`, _weak: true } : undefined })
);

site.projects.forEach((p, i) =>
  docs.push({
    _id: `project-${p.slug}`, _type: "project", name: p.name, slug: { _type: "slug", current: p.slug }, location: p.location, year: p.year,
    type: p.type, category: p.category, suburb: p.suburb, sizeM2: p.sizeM2, materials: p.materials, quote: p.quote, quoteAuthor: p.quoteAuthor,
    status: p.status, featured: Boolean(p.featured), order: (i + 1) * 10, summary: p.summary, body: p.body,
    facts: p.facts.map((f) => ({ _key: key(), ...f })), hero: image(p.hero), cover: image(p.cover), heroVideo: video(p.heroVideo),
    video: video(p.video), gallery: p.gallery.map(row), todo: p.todo,
    awards: p.awardIds.map((id) => ({ _key: key(), _type: "reference", _ref: id })),
  })
);

site.team.forEach((m, i) => docs.push({ _id: `team-${i}`, _type: "teamMember", name: m.name, role: m.role, bio: m.bio, photo: image(m.photo), order: (i + 1) * 10 }));
site.testimonials.forEach((t, i) => docs.push({ _id: `testimonial-${i}`, _type: "testimonial", quote: t.quote, author: t.author, project: t.project, image: image(t.image) }));
site.services.forEach((s, i) =>
  docs.push({ _id: `service-${s.slug}`, _type: "service", title: s.title, slug: { _type: "slug", current: s.slug }, lede: s.lede, body: s.body,
    points: s.points, icon: s.icon, image: image(s.image), order: (i + 1) * 10 })
);
(["life", "awardNight", "press", "onSite"] as const).forEach((set) =>
  docs.push({ _id: `photoSet-${set}`, _type: "photoSet", key: set, images: site[set].map(imageItem) })
);

const strip = (o: unknown): unknown =>
  Array.isArray(o) ? o.map(strip) : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined).map(([k2, v]) => [k2, strip(v)])) : o;

const outDir = path.join(root, ".sanity");
mkdirSync(outDir, { recursive: true });
const file = path.join(outDir, "seed.ndjson");
writeFileSync(file, docs.map((d) => JSON.stringify(strip(d))).join("\n"));
console.log(`Wrote ${docs.length} documents to ${path.relative(root, file)}`);

const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
  console.log("NEXT_PUBLIC_SANITY_PROJECT_ID is not set; skipping import. See docs/CMS.md.");
  process.exit(0);
}
execFileSync("npx", ["sanity", "dataset", "import", file, dataset, "--replace", "--allow-failing-assets"], {
  stdio: "inherit",
  cwd: root,
  env: { ...process.env, SANITY_AUTH_TOKEN: process.env.SANITY_API_WRITE_TOKEN || process.env.SANITY_AUTH_TOKEN },
});
