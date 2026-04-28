import { sanityFetch } from "@/sanity/lib/live";
import { CATEGORIES_QUERY } from "@/sanity/lib/queries";
import Link from "next/link";
import ProductCard, { type Product } from "@/components/ui/ProductCard";

export default async function CategoriesPage() {
  const { data: categories } = await sanityFetch({ query: CATEGORIES_QUERY });

  return (
    <main>
      <div>
        <Link href="/">Back to home</Link>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="aspect-square bg-stone-100 rounded-2xl flex items-center justify-center hover:bg-stone-200 transition-colors"
            >
              <span className="text-lg font-medium text-stone-700">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
