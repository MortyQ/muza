## Context

`pages/HomePage.vue` (1,126 lines) is a single-component showcase: VButton matrix with page-wide
loading/disabled toggles, VSegmentedControl, VTooltip, VCheckbox, VSwitch, VSelect, VTable, VDrawer,
VModal. The Home route (`coreRoutes.ts`) shows the header's `dateRange` and `granularity`
filters, held by `useGlobalFiltersStore`. The component guide (`features/component-docs`) has a
page per component at `/components/<family>/<page>`. There is no backend endpoint for orders or
KPIs, and no synced living specs yet.

## Goals / Non-Goals

**Goals:** five live patterns that are each a correct reference for the rules they exercise
(useTablePage, loading per element, identity swap in a drawer, navigation guard), linked to the
guide. **Non-Goals:** a visual redesign, new `@muzakit/ui` components, a real API.

## Decisions

1. **A feature, not a page.** `features/patterns/` with `index.ts` as the only export,
   `components/<pattern>/` per pattern (the folder rule applies at five patterns), `composables/`,
   `constants.ts` (mock rows, status options, KPI definitions), `types.ts`. `HomePage.vue` is layout
   only: a header and five `PatternBlock`s.

2. **`PatternBlock`** renders title, the one-line "when", the live slot and "Built from" — a
   list of `{ component, to }` whose `to` is the guide route. The links are built from the guide
   registry (`DOCS_FAMILIES`, exported through `features/component-docs/index.ts`) by component
   name, so a page that moves cannot leave a dead link; an unknown name fails the type-check.

3. **Mock data, real async.** `useMockOrders` / `useMockOrder(id)` / `useMockKpis(range,
   granularity)` resolve from `constants.ts` after 400–700 ms. The Screen states block can force a
   failure; no other pattern fails unless asked. A real `use-api` wrapper is not invented for an
   endpoint that does not exist.
   - **[SKEPTIC]** A reference built on a mock teaches a shape the app will not use: real screens
     go through `useApi` wrappers, with `data`/`loading`/`error` refs, not `AsyncState`.
   - **[ADVOCATE]** The patterns are about composition — which block owns its wait, what resets
     the page, what the drawer swaps on — and those hold either way.
   - **[VERDICT]** Mock, and each composable's return mirrors a `useApi` read
     (`data`, `loading`, `error` refs) so swapping in a wrapper later changes one file — the
     shape TypeScript Rule 14 exempts for library data layers.

4. **Filtered table** — `useOrdersTable()` owns search, status and reads the store's date range;
   `useTablePage([search, status, range])`; rows are a `computed` that filters, sorts nothing
   (VTable `sort: { type: "front" }`) and slices (Case B of the `vtable` skill). Selection through
   `v-model:selected-rows`, VBulkActionBar above it. `:loading` on VTable, never a page loader.

5. **Detail drawer** — the selected id lives in the table's parent; `useMockOrder(id)` is lazy and
   runs on id change; the body branches nothing selected → error → stale
   (`detail?.id !== selectedId`) → content (composables Rule 13). The drawer's open state is owned
   by `useModal`, with no local mirror.

6. **KPI row** — four VStat cards (revenue, orders, average order, refund rate with `danger` when
   over a threshold), figures in VCount, VSkeleton in place while loading, re-fetched when the
   store's range or granularity changes.

7. **Settings form** — a saved snapshot and an editable draft, `isDirty` as a `computed`, Save
   disabled while invalid; `useNavigationGuard` + `NavigationGuardModal` when dirty; `useToast` on
   save. Saving goes through the mock with a delay so the button's `loading` is real.

8. **Screen states** — a VSegmentedControl (Content, Loading, Empty, Error) over one card; Retry
   and the empty state's action run the mock and land on content.

9. **What the old Home has that the guide lacks** is moved to the guide before deletion. Known
   candidates: the page-wide "force loading / force disabled" toggles of the button matrix, and
   controls compared side by side in one toolbar row. Each is checked against the guide's pages;
   anything already covered is just dropped.

10. **Implementation on Sonnet, in two passes** — pass 1: feature skeleton, mock layer,
    PatternBlock, Filtered table and Drawer; pass 2: KPI row, Settings form, Screen states,
    deletion of the old Home. The main session reviews each pass's diff and checks it in the
    browser.

## Risks / Trade-offs

- The navigation guard on Home fires only with a dirty form, but it is still a dialog on the main
  page; Cancel resets the draft so it is easy to get out of.
- The KPI and table figures are mock: the page must not read as real numbers. The header line says
  the data is sample data.
