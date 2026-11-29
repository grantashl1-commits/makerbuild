import { defineArrayMember, defineField, defineType } from "sanity";

/** Image with required alt text and hotspot cropping. */
export const imageField = (name: string, title: string, opts: { required?: boolean; description?: string } = {}) =>
  defineField({
    name,
    title,
    type: "image",
    description: opts.description,
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Alt text",
        type: "string",
        description: "Describe the photo for screen readers and Google, e.g. 'Kitchen with black cabinetry'.",
        validation: (r) => r.required(),
      }),
    ],
    validation: opts.required ? (r) => r.required() : undefined,
  });

export const imageMember = defineArrayMember({
  type: "image",
  options: { hotspot: true },
  fields: [defineField({ name: "alt", title: "Alt text", type: "string", validation: (r) => r.required() })],
});

export const videoAsset = defineType({
  name: "videoAsset",
  title: "Video",
  type: "object",
  description: "MP4, muted on the site. Keep files under ~20MB (1080p, 30-60 seconds) so pages stay fast.",
  fields: [
    defineField({ name: "file", title: "Video file (.mp4)", type: "file", options: { accept: "video/mp4" } }),
    defineField({ name: "poster", title: "Poster image", type: "image", description: "Shown while the video loads." }),
    defineField({ name: "caption", title: "Caption", type: "string" }),
  ],
});

export const galleryRow = defineType({
  name: "galleryRow",
  title: "Gallery row",
  type: "object",
  fields: [
    defineField({
      name: "layout",
      title: "Layout",
      type: "string",
      initialValue: "pair",
      options: {
        layout: "radio",
        list: [
          { title: "Full width (1 photo)", value: "full" },
          { title: "Side by side (2 photos)", value: "pair" },
          { title: "Offset / staggered (2 photos)", value: "offset" },
          { title: "Three across (3 photos)", value: "trio" },
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "images",
      title: "Photos",
      type: "array",
      of: [imageMember],
      validation: (r) =>
        r.custom((imgs, ctx) => {
          const layout = (ctx.parent as { layout?: string })?.layout;
          const need = layout === "full" ? 1 : layout === "trio" ? 3 : 2;
          return (imgs?.length ?? 0) === need ? true : `This layout needs exactly ${need} photo${need > 1 ? "s" : ""}.`;
        }),
    }),
  ],
  preview: {
    select: { layout: "layout", media: "images.0" },
    prepare: ({ layout, media }) => ({ title: `Row: ${layout}`, media }),
  },
});

export const orderField = defineField({
  name: "order",
  title: "Sort order",
  type: "number",
  description: "Lower numbers show first.",
  initialValue: 10,
});
