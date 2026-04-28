import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import type { HOME_PAGE_QUERY_RESULT } from "../../../sanity.types";

type HeroBlockProps = Extract<
  NonNullable<NonNullable<HOME_PAGE_QUERY_RESULT>["pageBuilder"]>[number],
  { _type: "heroBlock" }
>;

export function HeroBlock({
  heading,
  subheading,
  ctaText,
  ctaLink,
  backgroundImage,
}: HeroBlockProps) {
  return (
    <section className="sticky top-0 h-[70vh] overflow-hidden bg-stone-200">
      {backgroundImage?.asset && (
        <Image
          src={urlFor(backgroundImage).url()}
          alt={heading ?? ""}
          fill
          className="object-cover"
          priority
        />
      )}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
        {heading && (
          <h1 className="text-5xl font-bold text-stone-800">{heading}</h1>
        )}
        {subheading && <p className="text-xl text-stone-600">{subheading}</p>}
        {ctaText && ctaLink && (
          <Link
            href={ctaLink}
            className="mt-4 px-8 py-3 border-2 border-stone-700 rounded-full text-stone-700 hover:bg-stone-700 hover:text-white transition-colors"
          >
            {ctaText}
          </Link>
        )}
      </div>
    </section>
  );
}
