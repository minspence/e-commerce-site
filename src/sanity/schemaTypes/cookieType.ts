import { defineField, defineType, defineArrayMember } from "sanity";

const PACK_PRICES: Record<string, number> = {
  specialty: 3.0,
  "variety-sampler": 15.0,
  "cookie-dippers": 7.0,
  "3-pack": 8.0,
  "6-pack": 15.0,
  "12-pack": 28.0,
};

const packVariant = {
  name: "packVariant",
  title: "Pack Variant",
  type: "object",
  fields: [
    defineField({
      name: "packType", // identifies WHICH pack it is
      title: "Pack Type",
      type: "string",
      options: {
        list: [
          { title: "Specialty of the Week", value: "specialty" },
          { title: "Variety Sampler", value: "variety-sampler" },
          { title: "Cookie Dippers", value: "cookie-dippers" },
          { title: "3-Pack", value: "3-pack" },
          { title: "6-Pack", value: "6-pack" },
          { title: "12-Pack", value: "12-pack" },
        ],
      },
    }),
    defineField({
      name: "quantity", // actual cookie count in the pack
      title: "Quantity",
      type: "number",
      readOnly: true,
      initialValue: ({ parent }) => {
        const counts: Record<string, number> = {
          specialty: 1,
          "variety-sampler": 6,
          "cookie-dippers": 6,
          "3-pack": 3,
          "6-pack": 6,
          "12-pack": 12,
        };
        return counts[parent?.packType] ?? undefined;
      },
    }),
    defineField({
      name: "price",
      title: "Price",
      type: "number",
      readOnly: true,
      initialValue: ({ parent }) => PACK_PRICES[parent?.packType] ?? undefined,
    }),
  ],
  preview: {
    select: { packType: "packType", price: "price" },
    prepare({ packType, price }: { packType?: string | null; price?: number | null; [key: string]: unknown }) {
      return {
        title: packType ?? undefined,
        subtitle: price != null ? `$${price}` : "No price set",
      };
    },
  },
};

export const cookieType = defineType({
  name: "cookies",
  title: "Cookies",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string" }),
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
      name: "variants",
      title: "Pack Variants",
      type: "array",
      of: [defineArrayMember({ ...packVariant })],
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
