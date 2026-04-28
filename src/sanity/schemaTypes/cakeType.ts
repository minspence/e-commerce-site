import { defineType, defineField, defineArrayMember } from "sanity";

const SIZE_PRICES: Record<string, number> = {
  '6"': 40.0,
  '8"': 60.0,
  '9"': 70.0,
};

const sizeVariant = {
  name: "sizeVariant",
  title: "Size Variant",
  type: "object",
  fields: [
    defineField({
      name: "sizeType", // identifies WHICH pack it is
      title: "Size Type",
      type: "string",
      options: {
        list: [
          { title: '6"', value: '6"' },
          { title: '8"', value: '8"' },
          { title: '9"', value: '9"' },
        ],
      },
    }),
    defineField({
      name: "quantity",
      title: "Quantity",
      type: "number",
      initialValue: 1,
    }),
    defineField({
      name: "price",
      title: "Price",
      type: "number",
      readOnly: true,
      initialValue: ({ parent }) => SIZE_PRICES[parent?.sizeType] ?? undefined,
    }),
  ],
  preview: {
    select: { sizeType: "sizeType", price: "price" },
    prepare({ sizeType, price }: { sizeType?: string | null; price?: number | null; [key: string]: unknown }) {
      return {
        title: sizeType ?? undefined,
        subtitle: price != null ? `$${price}` : "No price set",
      };
    },
  },
};

export const cakeType = defineType({
  name: "cakes",
  title: "Cakes",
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
    defineField({
      name: "image",
      title: "Image",
      type: "image",
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
    }),
    defineField({
      name: "details",
      title: "Details",
      description:
        "Add recipe details ingredients for regular, gluten-free, vegan, etc.",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "variants",
      title: "Size Variants",
      type: "array",
      of: [defineArrayMember({ ...sizeVariant })],
    }),
    defineField({
      name: "isFeatured",
      title: "Is Featured",
      type: "boolean",
    }),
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
