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

const categoryRoutes: RouteRecordRaw[] = DOCS_CATEGORIES.map(({ id, title, icon }, index) => ({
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
  { path: "/table-demo", redirect: "/components/table" },
];

export default [...categoryRoutes, ...legacyRedirects];
