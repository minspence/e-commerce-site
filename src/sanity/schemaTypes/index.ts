import { type SchemaTypeDefinition } from "sanity";
import { cookieType } from "./cookieType";
import { categoryType } from "./categoryType";
import { productType } from "./productType";
import { cakeType } from "./cakeType";
import { breadType } from "./breadType";
import { muffinType } from "./muffinType";
import { pageType } from "./pageType";
import { pageBuilderType } from "./pageBuilderType";
import { heroBlockType } from "./blocks/heroBlockType";
import { specialsGridBlockType } from "./blocks/specialsGridBlockType";
import { contactBlockType } from "./blocks/contactBlockType";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    pageType,
    pageBuilderType,
    heroBlockType,
    specialsGridBlockType,
    contactBlockType,
    cookieType,
    cakeType,
    muffinType,
    breadType,
    categoryType,
    productType,
  ],
};
