import type { DocsOutlineEntry, DocsPage, DocsSection, DocsTemplate } from "../types";

export type TemplateBlockKey = "variants" | "sizes" | "states" | "usage" | "props";

export interface TemplateBlock {
  key: TemplateBlockKey
  title: string
}

export const templateSlug = (template: DocsTemplate): string => template.component.toLowerCase();

/** The blocks a template has content for, in template order; the rest are omitted. */
export const templateBlocks = (template: DocsTemplate): TemplateBlock[] => {
  if (template.coming) {
    return template.props.length ? [{ key: "props", title: "Key props" }] : [];
  }

  const blocks: TemplateBlock[] = [];
  if (template.variants) blocks.push({ key: "variants", title: "Variants" });
  if (template.sizes) blocks.push({ key: "sizes", title: "Sizes" });
  if (template.states) blocks.push({ key: "states", title: "States" });
  if (template.usage) blocks.push({ key: "usage", title: "Usage" });
  if (template.props.length) blocks.push({ key: "props", title: "Key props" });
  return blocks;
};

export const blockId = (template: DocsTemplate, key: TemplateBlockKey): string =>
  `${templateSlug(template)}-${key}`;

/** What On this page lists: blocks, and the components too when a page has more than one. */
export const buildOutline = (
  page: DocsPage,
  sections: ReadonlyArray<DocsSection>,
): DocsOutlineEntry[] => {
  const templates = page.templates ?? [];
  const nested = templates.length > 1;

  const fromTemplates = templates.flatMap<DocsOutlineEntry>((template) => {
    const blocks = templateBlocks(template).map<DocsOutlineEntry>(({ key, title }) => ({
      id: blockId(template, key),
      name: title,
      level: nested ? 1 : 0,
    }));
    if (!nested) return blocks;
    return [{ id: templateSlug(template), name: template.component, level: 0 }, ...blocks];
  });

  const fromSections = sections.map<DocsOutlineEntry>(({ id, name }) => ({ id, name, level: 0 }));

  return [...fromTemplates, ...fromSections];
};
