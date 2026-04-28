import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import type { SanityImageSource } from "@sanity/image-url";

export type Product = {
  _id: string;
  name: string | null;
  slug: { current?: string | null } | null;
  image: SanityImageSource | null;
  summary: string | null;
  category: { _id: string; name: string | null } | null;
};

export default function ProductCard({ product }: { product: Product }) {
  const photoComing = "/images/fallbackImages/Photo_coming_soon.png";

  return (
    <div className="flex flex-col gap-3">
      <Image
        src={
          product.image
            ? urlFor(product.image).width(600).height(600).url()
            : photoComing
        }
        alt={product.name ?? "Product image"}
        width={600}
        height={600}
        className="w-full object-cover rounded-2xl"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
      />
      <div>
        {product.category?.name && (
          <span className="text-xs text-stone-400">{product.category.name}</span>
        )}
        <h2 className="text-base text-stone-700">{product.name}</h2>
        {product.summary && (
          <p className="text-sm text-stone-400 line-clamp-2">{product.summary}</p>
        )}
      </div>
      <Link
        href={`/products/${product.slug?.current}`}
        className="mt-auto border-2 border-stone-300 rounded-3xl text-stone-600 py-2 px-4 text-center text-sm hover:border-stone-500 hover:text-stone-800 transition-colors"
      >
        View Details
      </Link>
    </div>
  );
}
