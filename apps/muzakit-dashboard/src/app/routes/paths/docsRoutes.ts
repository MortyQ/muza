import type { RouteRecordRaw } from "vue-router";

import { DOCS_FAMILIES, DocsPageView } from "@/features/component-docs";

// The sidebar group takes the slot the two demo items held.
const COMPONENTS_GROUP = {
  menuGroup: "Components",
  menuGroupIcon: "lucide:component",
  menuGroupOrder: 5,
};

// Icons of the nested sidebar groups, by group label.
const GROUP_ICONS: Record<string, string> = { Table: "lucide:table" };

const toPascal = (id: string): string =>
  id.split("-").map(part => part.charAt(0).toUpperCase() + part.slice(1)).join("");

// Components/<Family>, and Components/<Family>/<Group> for pages that nest (Data → Table).
const pageRoutes: RouteRecordRaw[] = DOCS_FAMILIES.flatMap(
  ({ id, title, icon, pages }, familyIndex) => pages.map((page, pageIndex) => ({
    path: `/components/${id}/${page.id}`,
    name: `Components${toPascal(id)}${toPascal(page.id)}`,
    component: DocsPageView,
    props: { family: id, page: page.id },
    meta: {
      title: `Components · ${title} · ${page.group ? `${page.group} · ` : ""}${page.title}`,
      showInMenu: true,
      menuTitle: page.title,
      // A group sorts first among its siblings: its pages are listed before the family's own.
      menuOrder: pageIndex + 1,
      ...COMPONENTS_GROUP,
      menuGroup: page.group ? `Components/${title}/${page.group}` : `Components/${title}`,
      menuGroupMeta: {
        [title]: { icon, order: familyIndex + 1 },
        ...(page.group ? { [page.group]: { icon: GROUP_ICONS[page.group], order: 0 } } : {}),
      },
      permissions: ["read:list"],
    },
  })),
);

// Every URL the guide has ever had lands on the closest page of the regrouped one.
const legacyRedirects: RouteRecordRaw[] = [
  { path: "/components", redirect: "/components/actions/buttons" },
  { path: "/components-demo", redirect: "/components/actions/buttons" },
  { path: "/table-demo", redirect: "/components/data/table-structure" },
  { path: "/components/base", redirect: "/components/display/tags-chips" },
  { path: "/components/inputs", redirect: "/components/form-controls/text-input" },
  { path: "/components/feedback", redirect: "/components/feedback/loaders" },
  { path: "/components/layout", redirect: "/components/containers/card" },
  { path: "/components/overlay", redirect: "/components/overlays/modal" },
  { path: "/components/media", redirect: "/components/data/file-card" },
  { path: "/components/navigation", redirect: "/components/navigation/sidebar" },
  { path: "/components/table", redirect: "/components/data/table-structure" },
  { path: "/components/table/structure", redirect: "/components/data/table-structure" },
  { path: "/components/table/selection", redirect: "/components/data/table-selection" },
  { path: "/components/table/data", redirect: "/components/data/table-data" },
  { path: "/components/table/layout", redirect: "/components/data/table-layout" },
];

export default [...pageRoutes, ...legacyRedirects];
