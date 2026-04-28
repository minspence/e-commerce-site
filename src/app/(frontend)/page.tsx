import Link from "next/link";
import { sanityFetch } from "@/sanity/lib/live";
import { HOME_PAGE_QUERY } from "@/sanity/lib/queries";
import { PageBuilder } from "@/components/blocks/PageBuilder";

const staticCategories = [
  { name: "Cookies", href: "/products" },
  { name: "Cakes", href: "/products" },
  { name: "Bread", href: "/products" },
  { name: "Muffins", href: "/products" },
];

export default async function Home() {
  const { data: page } = await sanityFetch({ query: HOME_PAGE_QUERY });

  if (page?.pageBuilder?.length) {
    return (
      <main>
        <div className="relative z-10 bg-white">
          <PageBuilder content={page.pageBuilder} />
        </div>
      </main>
    );
  }

  return (
    <main>
      <section className="sticky top-0 h-[70vh] overflow-hidden bg-stone-200">
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
          <h1 className="text-5xl font-bold text-stone-800">Roots & Recipes</h1>
          <p className="text-xl text-stone-600">
            Handcrafted baked goods made fresh daily
          </p>
          <Link
            href="/products"
            className="mt-4 px-8 py-3 border-2 border-stone-700 rounded-full text-stone-700 hover:bg-stone-700 hover:text-white transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </section>

      <div className="relative z-10 bg-white">
        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-semibold text-stone-700 text-center mb-12">
              Weekly Specials
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {staticCategories.map((cat) => (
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
            <Link
              href="/products"
              className="mt-4 px-8 py-3 border-2 border-stone-700 rounded-full text-stone-700 hover:bg-stone-700 hover:text-white transition-colors"
            >
              Veiw all
            </Link>
          </div>
        </section>

        <section id="contact" className="py-20 px-6 bg-stone-50">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-semibold text-stone-700 mb-8">
              Find Us
            </h2>
            <address className="not-italic space-y-2 text-stone-600">
              <p>123 Bakery Lane</p>
              <p>City, State 12345</p>
              <p>
                <a href="tel:+10000000000" className="hover:underline">
                  (000) 000-0000
                </a>
              </p>
              <p>
                <a href="mailto:hello@bakery.com" className="hover:underline">
                  hello@bakery.com
                </a>
              </p>
            </address>
          </div>
        </section>
      </div>
    </main>
  );
}
