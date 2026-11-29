import { DOCS_FAMILIES, DOCS_SECTIONS } from "../constants";
import type { DocsPage } from "../types";

/**
 * Components other screens may link to. The union is what a caller is type-checked against, so a
 * name that is not listed fails `vue-tsc`; the load-time check below fails when a listed name has
 * lost its page in the registry.
 */
export const LINKABLE_COMPONENTS = [
  "VBulkActionBar",
  "VButton",
  "VCount",
  "VDatepicker",
  "VDrawer",
  "VEmptyState",
  "VInfoNotice",
  "VInput",
  "VLoader",
  "VSegmentedControl",
  "VSelect",
  "VSkeleton",
  "VStat",
  "VSwitch",
  "VTable",
  "VTag",
  "VToaster",
  "NavigationGuardModal",
] as const;

export type LinkableComponent = typeof LINKABLE_COMPONENTS[number];

// VTable has no page of its own: its guide is the Table group, and this is the first page of it.
const GROUP_ALIASES: Partial<Record<LinkableComponent, string>> = { VTable: "Table" };

const pagePath = (familyId: string, page: DocsPage): string =>
  `/components/${familyId}/${page.id}`;

// A section name can be a list of components ("VStat · VCount"): each part is its own key.
const buildPaths = (): Map<string, string> => {
  const sectionNames = new Map(DOCS_SECTIONS.map(({ id, name }) => [id, name]));
  const paths = new Map<string, string>();

  for (const family of DOCS_FAMILIES) {
    for (const page of family.pages) {
      const path = pagePath(family.id, page);
      const names = [
        ...(page.templates ?? []).map(({ component }) => component),
        ...(page.sections ?? []).flatMap(id => (sectionNames.get(id) ?? "").split(" · ")),
      ];

      for (const name of names) {
        if (name && !paths.has(name)) paths.set(name, path);
      }
      if (page.group && !paths.has(page.group)) paths.set(page.group, path);
    }
  }

  return paths;
};

const PATHS = buildPaths();

const resolve = (name: LinkableComponent): string | undefined =>
  PATHS.get(GROUP_ALIASES[name] ?? name);

for (const name of LINKABLE_COMPONENTS) {
  if (!resolve(name)) throw new Error(`The component guide has no page for "${name}"`);
}

/** The guide route of a component, as `/components/<family>/<page>`. */
export const docsPath = (name: LinkableComponent): string => resolve(name) ?? "/components";
