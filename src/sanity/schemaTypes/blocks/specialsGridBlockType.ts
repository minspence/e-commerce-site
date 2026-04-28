import { defineField, defineType, defineArrayMember } from "sanity";
import { BlockContentIcon } from "@sanity/icons";

export const specialsGridBlockType = defineType({
  name: "specialsGridBlock",
  title: "Specials Grid",
  type: "object",
  icon: BlockContentIcon,
  fields: [
    defineField({ name: "heading", title: "Heading", type: "string" }),
    defineField({
      name: "categories",
      title: "Categories",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "category" }] })],
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }: { title?: string | null; [key: string]: unknown }) {
      return {
        title: title ?? "Specials Grid",
        subtitle: "Specials Grid Block",
        media: BlockContentIcon,
      };
    },
  },
});
