## Why

`/components-demo` is one 950-line page with 33 sections in no particular order, and `/table-demo`
sits beside it as a second long page. Finding how a component behaves means scrolling, and there
is no place that says what a component is for. The owner wants a small, plain component guide with
its own navigation: the sidebar drills down into logical groups, and each group page shows what its
components do.

## What Changes

- A **Components** group in the sidebar replaces the two demo items. It drills down into one page
  per category: Base, Inputs, Feedback, Layout, Overlay, Media, Navigation, Table.
- Each category page has the same shape: a title and a one-line intro, then one section per
  component (name, one sentence on what it is for, live examples), and an **On this page** list
  that links to every section and marks the one in view.
- A section is addressable: `/components/inputs#vselect` opens the page scrolled to it.
- The current demo markup moves, unchanged in behaviour, into one demo file per component, grouped
  by category; the page shell, the section and the on-page list are shared.
- `/components-demo` and `/table-demo` redirect to `/components/base` and `/components/table`.
- Demo sections line up with the page title (no extra side padding). Already done ahead of this
  change.

Not in this change: props tables, code snippets, search. They can follow once the structure holds.

## Capabilities

### New Capabilities
- `dashboard-component-docs`: the component guide in the dashboard: its routes and sidebar group,
  the category page shape, section anchors and the on-page navigation.

### Modified Capabilities
None.

## Impact

- `apps/muzakit-dashboard` only: routes (`coreRoutes.ts`, route names), a new
  `features/component-docs/` (page shell, section, on-page nav, registry, per-component demos),
  `ComponentsDemoPage.vue`, `TableDemoPage.vue` and `pages/components-demo/*` are replaced.
- No change to `@muzakit/ui`; the sidebar's existing `menuGroup` nesting carries the drill-down.
