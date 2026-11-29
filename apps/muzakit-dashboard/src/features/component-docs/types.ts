import type { Component, Ref } from "vue";

export type DocsCategory
  = | "base"
    | "inputs"
    | "feedback"
    | "layout"
    | "overlay"
    | "media"
    | "navigation"
    | "table";

export interface DocsPageInfo {
  id: string
  title: string
  intro: string
  /** Ids of the sections (in `DOCS_SECTIONS[category]`) shown on this page, in order */
  sections: string[]
}

export interface DocsCategoryInfo {
  id: DocsCategory
  title: string
  intro: string
  icon: string
  /** A category with pages is a sidebar group of them instead of a single page */
  pages?: DocsPageInfo[]
}

export interface DocsSection {
  id: string
  name: string
  summary: string
  demo: () => Promise<{ default: Component }>
}

export interface UseActiveSectionReturn {
  activeId: Ref<string | null>
  scrollToSection: (id: string) => void
}
