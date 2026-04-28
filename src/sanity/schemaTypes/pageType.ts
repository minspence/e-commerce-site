import { defineField, defineType } from "sanity";

export const pageType = defineType({
  name: "page",
  title: "Page",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
    }),
    defineField({
      name: "pageBuilder",
      title: "Page Builder",
      type: "pageBuilder",
    }),
  ],
  preview: {
    select: { title: "title" },
    prepare({ title }: { title?: string | null; [key: string]: unknown }) {
      return { title: title ?? "Untitled Page" };
    },
  },
});
