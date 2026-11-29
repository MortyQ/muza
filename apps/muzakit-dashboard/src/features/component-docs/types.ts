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

export interface DocsCategoryInfo {
  id: DocsCategory
  title: string
  intro: string
  icon: string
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
