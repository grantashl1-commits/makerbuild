"use client";

// Maker Build content studio, served at /studio.
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool, type StructureResolver } from "sanity/structure";
import { dataset, projectId } from "./sanity/env";
import { schemaTypes, singletonTypes } from "./sanity/schemaTypes";
import { MARK } from "./src/components/brand-paths";

const Logo = () => (
  <svg viewBox={MARK.viewBox} style={{ height: 22, width: "auto" }} aria-label="Maker Build">
    <path fill="currentColor" fillRule="evenodd" d={MARK.d} />
  </svg>
);

const structure: StructureResolver = (S) =>
  S.list()
    .title("Maker Build")
    .items([
      S.listItem()
        .title("Enquiries")
        .id("enquiries")
        .child(S.documentTypeList("enquiry").title("Website enquiries").defaultOrdering([{ field: "receivedAt", direction: "desc" }])),
      S.divider(),
      S.listItem().title("Site settings").id("siteSettings").child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.listItem().title("Page text").id("pageCopy").child(S.document().schemaType("pageCopy").documentId("pageCopy")),
      S.divider(),
      S.documentTypeListItem("project").title("Projects"),
      S.documentTypeListItem("award").title("Awards"),
      S.documentTypeListItem("testimonial").title("Testimonials"),
      S.documentTypeListItem("teamMember").title("Team"),
      S.documentTypeListItem("service").title("Services"),
      S.documentTypeListItem("photoSet").title("Photo sets"),
    ]);

export default defineConfig({
  name: "makerbuild",
  title: "Maker Build",
  basePath: "/studio",
  projectId,
  dataset,
  icon: Logo,
  plugins: [structureTool({ structure }), visionTool()],
  schema: {
    types: schemaTypes,
    // Settings + page text are one-off documents: no "create new" or delete.
    templates: (templates) => templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
  document: {
    actions: (input, ctx) =>
      singletonTypes.has(ctx.schemaType) ? input.filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action)) : input,
  },
});
