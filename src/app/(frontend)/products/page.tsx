import { sanityFetch } from "@/sanity/lib/live";
import { ALL_PRODUCTS_QUERY } from "@/sanity/lib/queries";
import ProductCard, { type Product } from "@/components/ui/ProductCard";
import Link from "next/link";

export default async function ProductsPage() {
  const { data: products } = await sanityFetch({ query: ALL_PRODUCTS_QUERY });

  return (
    <main className="max-w-6xl mx-auto px-6 py-16">
      <Link href="/" className="text-lg text-stone-400 underline">
        Back home
      </Link>
      <h1 className="text-3xl font-semibold text-stone-700 mb-10">
        Our Baked Goods
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {(products as Product[]).map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </main>
  );
}
