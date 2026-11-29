import type { ComputedRef, MaybeRefOrGetter } from "vue";

/** One switchable workspace (partnership, organization, ...) */
export interface WorkspaceContextItem {
  id: string
  label: string
}

/** The signed-in user shown in the trigger and the menu */
export interface WorkspaceContextUser {
  name: string
  email?: string
  role?: string
  avatar?: string | null
  /** Shown in the trigger line instead of `name` */
  displayName?: string
}

export type WorkspaceContextPlacement = "bottom-left" | "bottom-right" | "top-left" | "top-right";

/** How a section's entries behave: `switch` checks the active one, `link` only marks it current */
export type WorkspaceContextSectionVariant = "switch" | "link";

/** One entry of a section; `permission` is an opaque string resolved by the host's `canAccess` */
export interface WorkspaceContextSectionItem extends WorkspaceContextItem {
  permission?: string
}

/** One titled group of the sectioned menu format */
export interface WorkspaceContextSection {
  id: string
  heading: string
  variant: WorkspaceContextSectionVariant
  items: ReadonlyArray<WorkspaceContextSectionItem>
  /** Section-local active entry. When set (incl. null) it overrides the menu-wide `activeId`
   *  for this section only. */
  activeId?: string | null
  /** Opaque permission; the section is hidden unless the host's `canAccess` grants it */
  permission?: string
  /** Second line of the head while this section's entry is the active one. Falls back to `caption`. */
  caption?: string
  /** Head fallback when no menu-wide `activeId` matches. Defaults to the first section. */
  primary?: boolean
}

// ── Resolver (`useWorkspaceContext`) ────────────────────────────────────────

/** One row of a rendered group; `tile` is its index in the flattened visible list */
export interface WorkspaceContextEntry {
  id: string
  label: string
  tile: number
  active: boolean
}

/** What the menu draws: the single list is normalised into one of these */
export interface WorkspaceContextGroup {
  id: string
  heading: string
  variant: WorkspaceContextSectionVariant
  caption: string | undefined
  primary: boolean
  entries: ReadonlyArray<WorkspaceContextEntry>
}

/** The entry the trigger and the menu head show */
export interface WorkspaceContextHead {
  label: string
  tile: number
  caption: string
}

export interface UseWorkspaceContextOptions {
  items: MaybeRefOrGetter<ReadonlyArray<WorkspaceContextItem> | undefined>
  sections: MaybeRefOrGetter<ReadonlyArray<WorkspaceContextSection> | undefined>
  activeId: MaybeRefOrGetter<string | null>
  /** Overrides the label looked up from the entries */
  activeLabel: MaybeRefOrGetter<string | undefined>
  caption: MaybeRefOrGetter<string>
  switchHeading: MaybeRefOrGetter<string>
  /** Always a getter: `toValue` would call a bare check function as if it were the getter */
  canAccess: () => ((permission: string) => boolean) | undefined
  user: MaybeRefOrGetter<WorkspaceContextUser | null>
}

export interface UseWorkspaceContextReturn {
  /** Both formats as one list of groups; empty when there is nothing to switch to */
  groups: ComputedRef<ReadonlyArray<WorkspaceContextGroup>>
  head: ComputedRef<WorkspaceContextHead>
  /** The override when given, else the head's label */
  activeLabel: ComputedRef<string>
  /** The head's initials, falling back to the user's, then to `?` */
  headInitials: ComputedRef<string>
}
