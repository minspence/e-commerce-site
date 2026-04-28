import { defineField, defineType } from "sanity";
import { BlockContentIcon } from "@sanity/icons";

export const contactBlockType = defineType({
  name: "contactBlock",
  title: "Contact Block",
  type: "object",
  icon: BlockContentIcon,
  fields: [
    defineField({ name: "heading", title: "Heading", type: "string" }),
    defineField({ name: "street", title: "Street Address", type: "string" }),
    defineField({ name: "cityStateZip", title: "City, State ZIP", type: "string" }),
    defineField({ name: "phone", title: "Phone", type: "string" }),
    defineField({ name: "email", title: "Email", type: "string" }),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }: { title?: string | null; [key: string]: unknown }) {
      return {
        title: title ?? "Contact",
        subtitle: "Contact Block",
        media: BlockContentIcon,
      };
    },
  },
});
