import { defineType, defineField } from "sanity";

export const breadType = defineType({
  name: "bread",
  title: "Bread",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name" },
    }),
    defineField({ name: "image", title: "Image", type: "image" }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
    }),
    defineField({
      name: "details",
      title: "Details",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "isSpecialty",
      title: "Specialty of the Week",
      type: "boolean",
    }),
    defineField({ name: "isFeatured", title: "Is Featured", type: "boolean" }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
    }),
  ],
  preview: {
    select: { title: "name", media: "image" },
    prepare({ title, media }) {
      return { title, media };
    },
  },
});
