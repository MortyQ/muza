import type { RouteRecordRaw } from "vue-router";

import { DOCS_CATEGORIES, DocsCategoryPage, type DocsCategory } from "@/features/component-docs";

import { RouteNames } from "../types/names";

const ROUTE_NAMES: Record<DocsCategory, string> = {
  base: RouteNames.COMPONENTS_BASE,
  inputs: RouteNames.COMPONENTS_INPUTS,
  feedback: RouteNames.COMPONENTS_FEEDBACK,
  layout: RouteNames.COMPONENTS_LAYOUT,
  overlay: RouteNames.COMPONENTS_OVERLAY,
  media: RouteNames.COMPONENTS_MEDIA,
  navigation: RouteNames.COMPONENTS_NAVIGATION,
  table: RouteNames.COMPONENTS_TABLE,
};

// The sidebar group takes the slot the two demo items held.
const COMPONENTS_GROUP = {
  menuGroup: "Components",
  menuGroupIcon: "lucide:component",
  menuGroupOrder: 5,
};

const PAGE_ROUTE_NAMES: Record<string, string> = {
  structure: RouteNames.COMPONENTS_TABLE_STRUCTURE,
  selection: RouteNames.COMPONENTS_TABLE_SELECTION,
  data: RouteNames.COMPONENTS_TABLE_DATA,
  layout: RouteNames.COMPONENTS_TABLE_LAYOUT,
};

// Categories with pages become a third menu level: Components/<Category>.
const pageRoutes: RouteRecordRaw[] = DOCS_CATEGORIES.flatMap(
  ({ id, title, icon, pages = [] }, index) => pages.map((page, pageIndex) => ({
    path: `/components/${id}/${page.id}`,
    name: PAGE_ROUTE_NAMES[page.id],
    component: DocsCategoryPage,
    props: { category: id, page: page.id },
    meta: {
      title: `Components · ${title} · ${page.title}`,
      showInMenu: true,
      menuTitle: page.title,
      menuOrder: pageIndex + 1,
      ...COMPONENTS_GROUP,
      menuGroup: `Components/${title}`,
      menuGroupMeta: { [title]: { icon, order: index + 1 } },
      permissions: ["read:list"],
    },
  })),
);

const categoryRoutes: RouteRecordRaw[] = DOCS_CATEGORIES
  .filter(({ pages }) => !pages)
  .map(({ id, title, icon }, index) => ({
    path: `/components/${id}`,
    name: ROUTE_NAMES[id],
    component: DocsCategoryPage,
    props: { category: id },
    meta: {
      title: `Components · ${title}`,
      showInMenu: true,
      menuTitle: title,
      menuIcon: icon,
      menuOrder: index + 1,
      ...COMPONENTS_GROUP,
      permissions: ["read:list"],
    },
  }));

const legacyRedirects: RouteRecordRaw[] = [
  { path: "/components-demo", redirect: "/components/base" },
  { path: "/components/table", name: RouteNames.COMPONENTS_TABLE, redirect: "/components/table/structure" },
  { path: "/table-demo", redirect: "/components/table/structure" },
];

export default [...categoryRoutes, ...pageRoutes, ...legacyRedirects];
