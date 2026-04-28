import { defineField, defineType } from "sanity";
import { BlockContentIcon } from "@sanity/icons";

export const heroBlockType = defineType({
  name: "heroBlock",
  title: "Hero",
  type: "object",
  icon: BlockContentIcon,
  fields: [
    defineField({ name: "heading", title: "Heading", type: "string" }),
    defineField({ name: "subheading", title: "Subheading", type: "string" }),
    defineField({ name: "ctaText", title: "CTA Button Text", type: "string" }),
    defineField({ name: "ctaLink", title: "CTA Button Link", type: "string" }),
    defineField({
      name: "backgroundImage",
      title: "Background Image",
      type: "image",
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }: { title?: string | null; [key: string]: unknown }) {
      return {
        title: title ?? "Hero",
        subtitle: "Hero Block",
        media: BlockContentIcon,
      };
    },
  },
});
