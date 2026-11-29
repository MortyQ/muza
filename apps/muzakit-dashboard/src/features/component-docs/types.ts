import type { Component, Ref } from "vue";

export type DocsFamilyId
  = | "actions"
    | "form-controls"
    | "display"
    | "feedback"
    | "containers"
    | "overlays"
    | "navigation"
    | "data";

export type DemoLoader = () => Promise<{ default: Component }>;

/** One entry of a component's Key props table. Types and defaults are hand-written text. */
export interface KeyProp {
  name: string
  type: string
  default?: string
  description: string
}

/** The props of a component, whether it is a class-style component or a generic function one. */
export type ComponentPropsOf<C>
  = C extends abstract new (...args: never) => { $props: infer P }
    ? P
    : C extends (props: infer P, ...args: never) => unknown
      ? P
      : never;

/** A Key props entry whose `name` must be a prop the component declares. */
export interface KeyPropFor<Name extends string> extends KeyProp {
  name: Name
}

export interface DocsUsage {
  /** When to reach for the component */
  use: string[]
  /** When another component is the better answer, and which */
  instead: { when: string, use: string }[]
}

export interface DocsTemplate {
  /** "VButton" */
  component: string
  /** One line: what the component is for */
  purpose: string
  /** 'import { VButton } from "@muzakit/ui";' */
  importLine: string
  variants?: DemoLoader
  sizes?: DemoLoader
  states?: DemoLoader
  usage?: DocsUsage
  props: KeyProp[]
  /** The blocks of this component are still to be written: shows the note instead of them */
  coming?: boolean
}

export interface DocsPage {
  id: string
  title: string
  intro: string
  /** Sidebar sub-group the page sits in, when the family nests pages (Data → Table) */
  group?: string
  /** Components written to the template, each its own block group under the page header */
  templates?: DocsTemplate[]
  /** Ids of `DOCS_SECTIONS` entries: demos not yet written to the template, shown in order */
  sections?: string[]
}

export interface DocsFamily {
  id: DocsFamilyId
  title: string
  intro: string
  icon: string
  pages: DocsPage[]
}

export interface DocsSection {
  id: string
  name: string
  summary: string
  demo: DemoLoader
}

/** An entry of the On this page list; level 1 is a block under a component header. */
export interface DocsOutlineEntry {
  id: string
  name: string
  level?: 0 | 1
}

export interface UseActiveSectionReturn {
  activeId: Ref<string | null>
  scrollToSection: (id: string) => void
}
