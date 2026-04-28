import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { sanityFetch } from "@/sanity/lib/live";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import {
  PRODUCT_BY_SLUG_QUERY,
  ALL_PRODUCT_SLUGS_QUERY,
} from "@/sanity/lib/queries";
import ProductDetail from "@/components/ui/ProductDetail";
import type { PortableTextBlock } from "next-sanity";

type Props = { params: Promise<{ product: string }> };

// Uses client.fetch (not sanityFetch) because generateStaticParams runs at
// build time with no HTTP request context — draftMode() is unavailable there.
export async function generateStaticParams() {
  const data = await client.fetch(ALL_PRODUCT_SLUGS_QUERY);
  return data.map((item: { slug: string | null }) => ({ product: item.slug }));
}

export default async function ProductPage({ params }: Props) {
  const photoComing = "/images/fallbackImages/Photo_coming_soon.png";
  const { product: slug } = await params;

  const { data: product } = await sanityFetch({
    query: PRODUCT_BY_SLUG_QUERY,
    params: { slug },
  });

  if (!product) notFound();

  const PACK_QUANTITIES: Record<string, number> = {
    specialty: 1,
    "variety-sampler": 6,
    "cookie-dippers": 6,
    "3-pack": 3,
    "6-pack": 6,
    "12-pack": 12,
  };
  const PACK_PRICES: Record<string, number> = {
    specialty: 3,
    "variety-sampler": 15,
    "cookie-dippers": 7,
    "3-pack": 8,
    "6-pack": 15,
    "12-pack": 28,
  };
  const SIZE_PRICES: Record<string, number> = { '6"': 40, '8"': 60, '9"': 70 };

  type RawVariant = {
    label?: string | null;
    packType?: string | null;
    sizeType?: string | null;
    quantity?: number | null;
    price?: number | null;
  };
  const variants = ((product.variants ?? []) as RawVariant[])
    .map((v) => ({
      label: v.label,
      quantity:
        v.quantity ??
        (v.packType ? PACK_QUANTITIES[v.packType] : null) ??
        (v.sizeType ? 1 : null),
      price:
        v.price ??
        (v.packType ? PACK_PRICES[v.packType] : null) ??
        (v.sizeType && SIZE_PRICES[v.sizeType]
          ? SIZE_PRICES[v.sizeType]
          : null),
    }))
    .filter(
      (v): v is { label: string; quantity: number; price: number } =>
        v.label != null && v.quantity != null && v.price != null,
    );

  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      <Link
        href="/products"
        className="text-lg text-stone-400 hover:text-stone-500 underline"
      >
        Back
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <Image
          src={
            product.image
              ? urlFor(product.image).width(720).height(720).url()
              : photoComing
          }
          alt={product.name ?? "Product image"}
          height={720}
          width={720}
          className="w-full object-cover rounded-2xl"
          priority
        />
        <ProductDetail
          productId={product._id}
          productType={product._type}
          productSlug={product.slug?.current ?? ""}
          name={product.name ?? ""}
          summary={product.summary ?? null}
          details={(product.details ?? null) as PortableTextBlock[] | null}
          variants={variants}
        />
      </div>
    </main>
  );
}
