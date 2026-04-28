import type { HOME_PAGE_QUERY_RESULT } from "../../../sanity.types";
import { HeroBlock } from "./HeroBlock";
import { SpecialsGridBlock } from "./SpecialsGridBlock";
import { ContactBlock } from "./ContactBlock";

type PageBuilderBlock = NonNullable<NonNullable<HOME_PAGE_QUERY_RESULT>["pageBuilder"]>[number];

export function PageBuilder({ content }: { content: PageBuilderBlock[] }) {
  if (!Array.isArray(content)) return null;

  return (
    <>
      {content.map((block) => {
        switch (block._type) {
          case "heroBlock":
            return <HeroBlock key={block._key} {...block} />;
          case "specialsGridBlock":
            return <SpecialsGridBlock key={block._key} {...block} />;
          case "contactBlock":
            return <ContactBlock key={block._key} {...block} />;
          default:
            return null;
        }
      })}
    </>
  );
}
