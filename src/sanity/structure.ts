import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Pages")
        .child(S.documentTypeList("page").title("Pages")),
      S.divider(),
      S.listItem()
        .title("Products")
        .child(
          S.list()
            .title("Products")
            .items([
              S.documentTypeListItem("cookies").title("Cookies"),
              S.documentTypeListItem("cakes").title("Cakes"),
              S.documentTypeListItem("bread").title("Bread"),
              S.documentTypeListItem("muffins").title("Muffins"),
              S.divider(),
              S.documentTypeListItem("category").title("Categories"),
            ])
        ),
    ]);
