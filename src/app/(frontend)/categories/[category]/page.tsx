import { sanityFetch } from "@/sanity/lib/live";
import { CATEGORY_QUERY } from "@/sanity/lib/queries";
import ProductCard, { type Product } from "@/components/ui/ProductCard";
import Link from "next/link";

type Props = {
  params: Promise<{ category: string }>;
};

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const { data: products } = await sanityFetch({
    query: CATEGORY_QUERY,
    params: { slug: category },
  });

  const categoryName =
    (products as Product[])[0]?.category?.name ?? category;

  return (
    <main className="max-w-6xl mx-auto px-6 py-16">
      <Link href="/products" className="text-lg text-stone-400 underline">
        All products
      </Link>
      <h1 className="text-3xl font-semibold text-stone-700 mt-4 mb-10">
        {categoryName}
      </h1>
      {(products as Product[]).length === 0 ? (
        <p className="text-stone-400">No products in this category yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {(products as Product[]).map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
