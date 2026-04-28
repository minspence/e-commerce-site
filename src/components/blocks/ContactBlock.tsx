import type { HOME_PAGE_QUERY_RESULT } from "../../../sanity.types";

type ContactBlockProps = Extract<
  NonNullable<NonNullable<HOME_PAGE_QUERY_RESULT>["pageBuilder"]>[number],
  { _type: "contactBlock" }
>;

export function ContactBlock({ heading, street, cityStateZip, phone, email }: ContactBlockProps) {
  return (
    <section id="contact" className="py-20 px-6 bg-stone-50">
      <div className="max-w-5xl mx-auto">
        {heading && (
          <h2 className="text-2xl font-semibold text-stone-700 mb-8">
            {heading}
          </h2>
        )}
        <address className="not-italic space-y-2 text-stone-600">
          {street && <p>{street}</p>}
          {cityStateZip && <p>{cityStateZip}</p>}
          {phone && (
            <p>
              <a href={`tel:${phone.replace(/\D/g, "")}`} className="hover:underline">
                {phone}
              </a>
            </p>
          )}
          {email && (
            <p>
              <a href={`mailto:${email}`} className="hover:underline">
                {email}
              </a>
            </p>
          )}
        </address>
      </div>
    </section>
  );
}
