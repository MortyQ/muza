## Context

The dashboard has two long demo pages: `ComponentsDemoPage.vue` (≈950 lines, 33 sections, some
already split into `pages/components-demo/*Demo.vue`) and `TableDemoPage.vue` plus
`pages/table-demo/`. The sidebar already nests through route meta: `menuGroup` (with
`menuGroupIcon` / `menuGroupOrder`) turns routes into a collapsible group, as `mockRoutes.ts` does
for Reports and Settings. Nothing in `@muzakit/ui` needs to change.

## Goals / Non-Goals

**Goals:** find a component in two clicks; one predictable page shape; deep links to a component;
keep every existing example working.

**Non-Goals:** props tables, code snippets, search, a docs engine or markdown pipeline. Copy for
each component is one sentence, written by hand.

## Decisions

1. **One page per category, not per component.** Eight menu items instead of about forty; related
   components (VInput, VSelect, VDatepicker) sit side by side, which is how they are compared. A
   per-component page can come later inside the same shell if a category grows long.

2. **Categories follow `libs/ui/src/components/` folders**, so a component's place in the guide
   is where it lives in the code:
   - Base: VAvatar, VChip, VTag, VCopyButton, VButton, VIcon (where demos exist)
   - Inputs: field additions (VInput, VSelect, VDatepicker), VSegmentedControl, VFilterPopover,
     VBulkInput, DragNDrop / VFileUpload, VListEditor
   - Feedback: VStat, VCount, VSkeleton, VEmptyState, VProgressBar, VLoader, VPageLoader, VStepper
   - Layout: VCard, VAccordion, VInfoNotice, VScrollPanel, VTab, VSideDock
   - Overlay: VFloating, VActionMenu, VLightbox, VBulkActionBar, VUnsavedChangesModal,
     NavigationGuardModal
   - Media: VFileCard, VFileTypeIcon
   - Navigation: VWorkspaceContext, sidebar route matching
   - Table: every current `/table-demo` example, each as its own section
   A combined demo that shows several components (field additions, VStat · VCount · …) is split
   into one section per component where its markup separates cleanly; where it does not, the
   section is named for the group and the on-page list shows it once.

3. **Data drives the page.** `features/component-docs/constants.ts` holds a
   `Record<DocsCategory, DocsSection[]>`, each section `{ id, name, summary, demo }` where `demo`
   is a lazily imported component. The category page renders the registry; adding a component is
   one entry and one demo file. Routes are generated from the same category list.

4. **Shell, section and on-page nav are three small components** in
   `features/component-docs/components/`: `DocsCategoryPage` (title, intro, layout grid),
   `DocsSection` (anchor id, name, summary, slot), `DocsOnThisPage` (links, active mark). The
   active mark comes from one `IntersectionObserver` in a `useActiveSection` composable; clicking
   sets the hash with `router.replace` and scrolls with `scroll-margin-top`, so the header never
   covers a heading.

5. **Narrow screens:** below 1280px the on-page list becomes a `VSelect` above the sections (the
   library's own control, not a hand-made dropdown). Above it, a sticky right column.

6. **Old routes redirect** (`/components-demo` → `/components/base`, `/table-demo` →
   `/components/table`) rather than 404, since they have been linked from notes and chats.

## Risks / Trade-offs

- **Lazy demos and anchors:** a section below the fold may not have rendered when the hash
  scroll runs. Mitigation: the section wrapper is rendered eagerly with a min-height; only the demo
  inside is lazy, so the anchor exists from the first frame.
- **Moving 1,000+ lines of demo markup** risks breaking an example. Mitigation: demos move as
  whole blocks with no behaviour edits, and the browser pass opens every section.
- **One-sentence summaries can be wrong.** They are taken from each component's own JSDoc or
  OpenSpec requirement, not invented.

## Open Questions

- Category order and names are as above; rename or regroup before apply if wanted.
- Should Home keep a link card to the guide, or is the sidebar enough? Default: sidebar only.
