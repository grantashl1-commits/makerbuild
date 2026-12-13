import { defineArrayMember, defineField, defineType } from "sanity";
import { MATERIALS, SUBURBS } from "../../src/content/types";
import { imageField, imageMember, orderField } from "./shared";

export const project = defineType({
  name: "project",
  title: "Projects",
  type: "document",
  groups: [
    { name: "main", title: "Main", default: true },
    { name: "media", title: "Photos + video" },
    { name: "awards", title: "Awards" },
    { name: "spec", title: "Spec sheet" },
  ],
  fields: [
    defineField({ name: "name", title: "Project name", type: "string", group: "main", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Web address", type: "slug", group: "main", options: { source: "name" }, validation: (r) => r.required() }),
    defineField({ name: "location", type: "string", group: "main", validation: (r) => r.required() }),
    defineField({ name: "year", type: "string", group: "main" }),
    defineField({ name: "type", title: "Project type", type: "string", group: "main", initialValue: "New build" }),
    defineField({
      name: "category",
      title: "Filter category",
      type: "string",
      group: "main",
      initialValue: "new-build",
      options: { list: [{ title: "New build", value: "new-build" }, { title: "Renovation / alteration / addition", value: "renovation" }], layout: "radio" },
    }),
    defineField({
      name: "suburb",
      title: "Suburb",
      description: "Shown as the home's location label. Suburb only, never a street address.",
      type: "string",
      group: "main",
      options: { list: [...SUBURBS] },
    }),
    defineField({ name: "sizeM2", title: "Size (m²)", type: "number", group: "main" }),
    defineField({
      name: "materials",
      title: "Main materials",
      description: "For your reference only; not shown on the site. To show products and finishes, use the Spec sheet tab.",
      type: "array",
      group: "main",
      of: [{ type: "string" }],
      options: { list: [...MATERIALS] },
    }),
    defineField({ name: "quote", title: "Client quote", type: "text", rows: 3, group: "main" }),
    defineField({ name: "quoteAuthor", title: "Quote author", type: "string", group: "main" }),
    defineField({
      name: "status",
      type: "string",
      group: "main",
      initialValue: "Completed",
      options: { list: ["Completed", "Under construction", "Coming soon"], layout: "radio" },
    }),
    defineField({ name: "featured", title: "Feature on the homepage", type: "boolean", group: "main", initialValue: false }),
    orderField,
    defineField({ name: "summary", title: "Short summary", type: "text", rows: 3, group: "main", validation: (r) => r.required().max(240) }),
    defineField({ name: "body", title: "Story (paragraphs)", type: "array", of: [{ type: "text", rows: 4 }], group: "main" }),
    defineField({
      name: "facts",
      title: "Key facts",
      type: "array",
      group: "main",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "label", type: "string" }),
            defineField({ name: "value", type: "string" }),
          ],
          preview: { select: { title: "label", subtitle: "value" } },
        }),
      ],
    }),
    { ...imageField("hero", "Hero photo", { required: true }), group: "media" },
    defineField({ name: "heroVideo", title: "Hero video (optional, replaces hero photo)", type: "videoAsset", group: "media" }),
    { ...imageField("cover", "Card / thumbnail photo", { required: true }), group: "media" },
    defineField({ name: "gallery", title: "Gallery", type: "array", of: [{ type: "galleryRow" }], group: "media" }),
    defineField({ name: "video", title: "Walk-through video", type: "videoAsset", group: "media" }),
    defineField({ name: "awards", type: "array", of: [{ type: "reference", to: [{ type: "award" }] }], group: "awards" }),
    defineField({
      name: "showSpec",
      title: "Show the spec sheet",
      description: "Only turn this on once the homeowners are happy for their selections to be shown. See docs/SPEC-SHEET.md for what to collect.",
      type: "boolean",
      group: "spec",
      initialValue: false,
    }),
    defineField({
      name: "spec",
      title: "Spec sheet",
      type: "object",
      group: "spec",
      options: { collapsible: false },
      fields: [
        defineField({ name: "bedrooms", type: "number" }),
        defineField({ name: "bathrooms", type: "number", description: "Use .5 for a powder room, e.g. 2.5." }),
        defineField({ name: "living", title: "Living areas", type: "number" }),
        defineField({ name: "garaging", title: "Garaging (cars)", type: "number" }),
        defineField({
          name: "areas",
          title: "Areas",
          description: "e.g. Floor area 330, Garage 48, Decks + terraces 60.",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              fields: [
                defineField({ name: "label", type: "string", validation: (r) => r.required() }),
                defineField({ name: "m2", title: "m²", type: "number" }),
              ],
              preview: { select: { title: "label", subtitle: "m2" } },
            }),
          ],
        }),
        imageField("floorPlan", "Floor plan", { description: "Optional. A clean plan on a white background, without the street address." }),
        defineField({
          name: "groups",
          title: "Selections",
          description: "Groups such as Exterior, Kitchen, Bathrooms, Interiors, Comfort, The team.",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              fields: [
                defineField({ name: "title", type: "string", validation: (r) => r.required() }),
                defineField({
                  name: "items",
                  title: "Lines",
                  type: "array",
                  of: [
                    defineArrayMember({
                      type: "object",
                      fields: [
                        defineField({ name: "item", title: "What", description: "e.g. Benchtops", type: "string", validation: (r) => r.required() }),
                        defineField({ name: "product", title: "Product + finish", description: "e.g. 20 mm engineered stone, honed", type: "string" }),
                        defineField({ name: "supplier", title: "Supplier (optional)", type: "string" }),
                      ],
                      preview: { select: { title: "item", subtitle: "product" } },
                    }),
                  ],
                }),
              ],
              preview: { select: { title: "title" } },
            }),
          ],
        }),
      ],
    }),
    defineField({ name: "todo", title: "Internal notes (not shown on site)", type: "text", rows: 2, group: "main" }),
  ],
  orderings: [{ title: "Sort order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "location", media: "cover" } },
});

export const award = defineType({
  name: "award",
  title: "Awards",
  type: "document",
  fields: [
    defineField({ name: "year", type: "number", validation: (r) => r.required() }),
    defineField({ name: "programme", type: "string", initialValue: "Registered Master Builders House of the Year" }),
    defineField({ name: "region", type: "string", initialValue: "Bay of Plenty & Central Plateau" }),
    defineField({
      name: "level",
      type: "string",
      options: { list: ["Supreme", "Gold", "Silver", "Bronze", "Category Winner", "National Top 100"] },
      validation: (r) => r.required(),
    }),
    defineField({ name: "category", type: "string" }),
    defineField({ name: "project", type: "reference", to: [{ type: "project" }] }),
    defineField({ name: "projectName", title: "Project name (if not linked)", type: "string" }),
  ],
  orderings: [{ title: "Year", name: "year", by: [{ field: "year", direction: "desc" }] }],
  preview: {
    select: { year: "year", level: "level", category: "category", p: "project.name", n: "projectName" },
    prepare: ({ year, level, category, p, n }) => ({ title: `${year} ${level}${category ? ` / ${category}` : ""}`, subtitle: p ?? n }),
  },
});

export const teamMember = defineType({
  name: "teamMember",
  title: "Team",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", type: "string" }),
    defineField({ name: "bio", type: "text", rows: 5 }),
    imageField("photo", "Photo", { required: true }),
    orderField,
  ],
  orderings: [{ title: "Sort order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "role", media: "photo" } },
});

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonials",
  type: "document",
  fields: [
    defineField({ name: "quote", type: "text", rows: 6, validation: (r) => r.required() }),
    defineField({ name: "author", title: "Client name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "project", title: "Project (optional)", type: "string" }),
    imageField("image", "Image (optional)"),
  ],
  preview: { select: { title: "author", subtitle: "quote", media: "image" } },
});

export const service = defineType({
  name: "service",
  title: "Services",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" } }),
    defineField({ name: "lede", title: "One-line intro", type: "string" }),
    defineField({ name: "body", type: "text", rows: 5 }),
    defineField({ name: "points", title: "Bullet points", type: "array", of: [{ type: "string" }] }),
    imageField("image", "Photo", { required: true }),
    defineField({
      name: "icon",
      type: "string",
      initialValue: "design",
      options: { list: [{ title: "Design + Build", value: "design" }, { title: "Renovate / add", value: "renovate" }], layout: "radio" },
    }),
    orderField,
  ],
  preview: { select: { title: "title", media: "image" } },
});

export const photoSet = defineType({
  name: "photoSet",
  title: "Photo sets",
  type: "document",
  description: "Shared photo collections used around the site.",
  fields: [
    defineField({
      name: "key",
      title: "Used for",
      type: "string",
      readOnly: ({ document }) => Boolean(document?._createdAt),
      options: {
        list: [
          { title: "Off the tools / social grid", value: "life" },
          { title: "Awards night", value: "awardNight" },
          { title: "Press features", value: "press" },
          { title: "On site / process", value: "onSite" },
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({ name: "images", title: "Photos", type: "array", of: [imageMember], options: { layout: "grid" } }),
  ],
  preview: { select: { title: "key", media: "images.0" } },
});

/** Website enquiries, written by /api/contact. Read-only in the Studio. */
export const enquiry = defineType({
  name: "enquiry",
  title: "Enquiries",
  type: "document",
  readOnly: true,
  fields: [
    defineField({ name: "receivedAt", title: "Received", type: "datetime" }),
    defineField({ name: "name", type: "string" }),
    defineField({ name: "email", type: "string" }),
    defineField({ name: "phone", type: "string" }),
    defineField({ name: "projectType", title: "Project type", type: "string" }),
    defineField({ name: "message", type: "text", rows: 8 }),
  ],
  orderings: [{ title: "Newest first", name: "received", by: [{ field: "receivedAt", direction: "desc" }] }],
  preview: {
    select: { title: "name", subtitle: "projectType", date: "receivedAt" },
    prepare: ({ title, subtitle, date }) => ({ title, subtitle: [date?.slice(0, 10), subtitle].filter(Boolean).join(" / ") }),
  },
});
