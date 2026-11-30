import { defineField, defineType } from "sanity";
import { imageField } from "./shared";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  groups: [
    { name: "contact", title: "Contact", default: true },
    { name: "social", title: "Social" },
    { name: "video", title: "Videos" },
  ],
  fields: [
    defineField({ name: "name", type: "string", group: "contact", initialValue: "Maker Build" }),
    defineField({ name: "tagline", type: "string", group: "contact" }),
    defineField({ name: "description", title: "Search engine description", type: "text", rows: 3, group: "contact" }),
    defineField({ name: "email", type: "string", group: "contact" }),
    defineField({ name: "phone", title: "Phone (as displayed)", type: "string", group: "contact" }),
    defineField({ name: "phoneHref", title: "Phone (international, for tap-to-call)", type: "string", group: "contact", description: "e.g. +64278124902" }),
    defineField({ name: "postal", title: "Postal address", type: "string", group: "contact" }),
    defineField({ name: "area", title: "Service area", type: "string", group: "contact" }),
    defineField({ name: "facebook", type: "url", group: "social" }),
    defineField({ name: "facebookFollowers", title: "Facebook follower count", type: "string", group: "social" }),
    defineField({ name: "instagram", type: "url", group: "social" }),
    defineField({ name: "instagramHandle", type: "string", group: "social" }),
    defineField({ name: "heroVideo", title: "Homepage hero video", description: "Plays muted behind the homepage headline. Landscape or square MP4, 20-40 seconds.", type: "videoAsset", group: "video" }),
    defineField({ name: "awardVideo", title: "Award-winning home video", type: "videoAsset", group: "video" }),
    defineField({ name: "timelapseVideo", title: "Construction time-lapse", type: "videoAsset", group: "video" }),
    defineField({ name: "processVideo", title: "On-site process video", type: "videoAsset", group: "video" }),
    defineField({ name: "teamVideo", title: "Team / off the tools video", type: "videoAsset", group: "video" }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});

export const pageCopy = defineType({
  name: "pageCopy",
  title: "Page text",
  type: "document",
  fields: [
    defineField({
      name: "home",
      title: "Homepage",
      type: "object",
      fields: [
        defineField({ name: "heroEyebrow", title: "Hero small heading", type: "string" }),
        defineField({ name: "heroTitle", title: "Hero headline", type: "string" }),
        defineField({ name: "heroSub", title: "Hero intro", type: "text", rows: 2 }),
        defineField({ name: "intro", title: "Who we are statement", type: "text", rows: 4 }),
        defineField({
          name: "marquee",
          title: "Scrolling banner",
          description: "Keep it to 1-2 short phrases so it stays easy to read.",
          type: "array",
          of: [{ type: "string" }],
          validation: (r) => r.max(3),
        }),
        defineField({ name: "awardsTitle", title: "Awards heading", type: "string" }),
        defineField({ name: "awardsBody", title: "Awards intro", type: "text", rows: 3 }),
      ],
    }),
    defineField({
      name: "about",
      title: "About page",
      type: "object",
      fields: [
        defineField({ name: "title", type: "string" }),
        defineField({ name: "story", title: "Story paragraphs", type: "array", of: [{ type: "text", rows: 4 }] }),
        imageField("teamBanner", "Team banner photo", { description: "Shown full width at the top of the About page, uncropped." }),
        imageField("familyPhoto", "Family photo"),
        defineField({ name: "familyCaption", title: "Family photo caption", type: "string" }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Page text" }) },
});
