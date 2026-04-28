import { defineQuery } from "next-sanity";

// To add new types: append to the array e.g. ["cookies", "cakes", "brownies", "breads"]
export const ALL_PRODUCTS_QUERY = defineQuery(`
  *[_type in ["cookies", "cakes", "bread", "muffins"]] | order(name asc){
    _id,
    _type,
    name,
    slug,
    image,
    summary,
    category->{ _id, name, slug }
  }
`);

export const ALL_PRODUCT_SLUGS_QUERY = defineQuery(`
  *[_type in ["cookies", "cakes", "bread", "muffins"] && defined(slug.current)]{
    "slug": slug.current
  }
`);

export const CATEGORIES_QUERY = defineQuery(`
  *[_type in ["cookies", "cakes", "bread", "muffins"] && category == $category] {
  _id,
  _type,
  name,
  slug,
  image,
  }
`);

export const CATEGORY_QUERY = defineQuery(`
  *[_type in ["cookies", "cakes", "bread", "muffins"] && category->slug.current == $slug] | order(name asc){
    _id,
    _type,
    name,
    slug,
    image,
    summary,
    category->{ _id, name, slug }
  }
`);

export const HOME_PAGE_QUERY = defineQuery(`
  *[_type == "page" && slug.current == "home"][0]{
    _id,
    title,
    pageBuilder[]{
      ...,
      _type == "specialsGridBlock" => {
        ...,
        categories[]->{
          _id,
          name,
          slug
        }
      }
    }
  }
`);

// coalesce(packType, sizeType) normalizes the variant label across product types:
// cookies use packType, cakes use sizeType — both map to "label" here.
export const PRODUCT_BY_SLUG_QUERY = defineQuery(`
  *[_type in ["cookies", "cakes", "bread", "muffins"] && slug.current == $slug][0]{
    _id,
    _type,
    name,
    slug,
    image,
    summary,
    details[],
    category->{ _id, name, slug },
    variants[defined(coalesce(packType, sizeType))]{
      "label": coalesce(packType, sizeType),
      packType,
      sizeType,
      quantity,
      price
    }
  }
`);
