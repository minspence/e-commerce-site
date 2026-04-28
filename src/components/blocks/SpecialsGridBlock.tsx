import Link from "next/link";
import type { HOME_PAGE_QUERY_RESULT } from "../../../sanity.types";

type SpecialsGridBlockProps = Extract<
  NonNullable<NonNullable<HOME_PAGE_QUERY_RESULT>["pageBuilder"]>[number],
  { _type: "specialsGridBlock" }
>;

export function SpecialsGridBlock({ heading, categories }: SpecialsGridBlockProps) {
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        {heading && (
          <h2 className="text-2xl font-semibold text-stone-700 text-center mb-12">
            {heading}
          </h2>
        )}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories?.map((cat) => (
            <Link
              key={cat._id}
              href={`/categories/${cat.slug?.current ?? ""}`}
              className="aspect-square bg-stone-100 rounded-2xl flex items-center justify-center hover:bg-stone-200 transition-colors"
            >
              <span className="text-lg font-medium text-stone-700">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
