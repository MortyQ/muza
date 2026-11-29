# Tasks

Each group below is one block and one commit. The block loop of `.claude/review/PIPELINE.md`
applies: `.claude/hooks/review.sh` on each staged block, and with `REVIEW_MODE=feature` once at
handoff. Load the `vtable` skill (and its `internals.md`) before every group; apply
`emil-design-eng` to groups 3–6. Each block adds its own `libs/ui/CHANGELOG.md` entry under
"Unreleased".

Groups 5 and 6 wait on the owner's answers to Q2 and Q1 (design.md). Groups 1–4 and 7 do not.

## 1. Dependent select-all — `fix(ui): cascade VTable select-all to child rows in dependent mode`

- [x] 1.1 Add `toggleAllRows` cases to `libs/ui/tests/unit/table/composables/useTableSelection.spec.ts`
  for every scenario of "Select-all cascades to descendants" (collapsed parents select, clear,
  `selectOnlyVisible`, `selectChildren` off, independent mode), with `makeTreeRows()` from
  `tests/setup/table.ts`. Verify: the cascade cases fail against today's composable.
- [x] 1.2 In `composables/useTableSelection.ts`, cascade `getAllChildrenIds` /
  `getVisibleChildrenIds` from `toggleAllRows` the way `toggleRow` already does (core `959905674`),
  replacing the `Set`, not mutating it. Verify: 1.1 passes, and so does the rest of
  `pnpm --filter @muzakit/ui test:unit -- table`.
- [x] 1.3 Add one VTable wiring test in `tests/unit/table/VTable.spec.ts` (`virtualized: false`):
  clicking the header checkbox over collapsed parents emits `update:selected-rows` with the
  children. Verify: it passes; CHANGELOG "Fixed" entry added.

## 2. Custom empty state — `feat(ui)!: #empty-state replaces the table's default empty copy`

- [x] 2.1 Port core's two `TableEmptyState` cases into the `TableEmptyState` block of `tests/unit/table/components/TableToolbar.spec.ts`
  (replaces the copy; falls back when the slot renders only a comment), plus "no slot wrapper when
  nothing is slotted" and a VTable-level case with `<p v-if="false">` in `#empty-state`. Verify:
  the replace and no-wrapper cases fail today.
- [x] 2.2 In `components/TableEmptyState.vue`, wrap the icon, title and description as the fallback
  content of the default `<slot>` and delete `.v-table-empty-state-slot` and its rule (design.md,
  Decision 2). VTable keeps forwarding `<slot name="empty-state" />`. Verify: 2.1 passes; a button
  in the slot stays clickable (the content keeps `pointer-events: auto`), asserted with a click.
- [x] 2.3 Update the table `README.md`, the `vtable` skill's "Empty state" row, and the CHANGELOG
  with a **BREAKING** "Changed" entry and its one-line migration. Verify: `grep -rn "empty-state"
  apps` finds no consumer relying on the old behaviour.

## 3. Card elevation — `fix(ui): the table rests at card elevation`

- [x] 3.1 Add a token contract to `tests/visual/tokens/table/table.tokens.spec.ts`: the wrapper's
  `box-shadow` equals `--ui-shadow-sm` in both themes (`tokenAsValue()`). Verify: it fails today
  (the wrapper is on `-lg`).
- [x] 3.2 Set `.v-table-wrapper` to `box-shadow: var(--ui-shadow-sm)` in `assets/styles/_wrapper.scss`
  with the reason in a comment (a table at rest is a card). Leave the export menu, column dialogs
  and fullscreen panel on `-lg`. Verify: 3.1 passes under `pnpm --filter @muzakit/ui test:tokens`
  (clear `libs/ui/node_modules/.vite` first); CHANGELOG "Changed" entry.

## 4. Scrollbar delta — `fix(ui): keep the table's scrollbar thumb under the pointer`

- [x] 4.1 Extend the "scrollbars" block in `tests/unit/table/VTable.spec.ts`: the container's scroll
  listener is passive (spy on `addEventListener` and assert `{ passive: true }`). Verify: it fails
  today.
- [ ] 4.2 Use `@scroll.passive` on the scroll container, and in `_wrapper.scss` give
  `::-webkit-scrollbar-thumb:hover` and `:active` the `--scrolling` thumb colour (design.md,
  Decision 4). Verify: 4.1 passes; in Safari, hovering an idle table's thumb shows it, and Chrome
  is unchanged. CHANGELOG "Changed" entry.

## 5. Narrow toolbar search — `feat(ui): narrow the table toolbar search` (after Q2)

- [x] 5.1 Add a browser layout case to `tests/visual/tokens/table/VTable.layout.spec.ts` for both
  scenarios of "The toolbar search stays narrow", with a `#toolbar-filters` slot, at 1200px and
  400px. Verify: the 1200px case fails today (the column reaches 400px).
- [x] 5.2 Set `.v-toolbar-search-split { max-width: 17.5rem }` (or the width Q2 settles) in
  `_toolbar.scss`; keep the ≤ 500px container rule. Verify: 5.1 passes; CHANGELOG entry.

## 6. Header and checkbox sizing — `feat(ui): rowHeight sizes body rows only` (after Q1)

- [x] 6.1 Rewrite the two layout cases that pin today's derivation ("follows a denser rowHeight with
  the header", "makes the checkbox column as wide as the row is tall") into the two scenarios of
  "Header height and checkbox column do not follow rowHeight". Verify: the `rowHeight` 64 case fails
  today.
- [ ] 6.2 VTable writes `--v-table-row-h-base` from `DEFAULT_ROW_HEIGHT` beside `--v-table-row-h`;
  `$table-header-height` and the checkbox column width read it; the total row keeps
  `--v-table-row-h` (design.md, Decision 3). Update the `_variables.scss` comment and the
  `constants.ts` doc. Verify: 6.1 passes, the other layout cases still pass, and the default table
  is pixel-identical by eye on `/table-demo`. CHANGELOG "Changed" entry.

## 7. Page-layout helpers — `feat(ui): export tableHeight and the fullscreen modal id`

- [x] 7.1 Port core's `tableHeight.spec.ts` (11 cases) to `tests/unit/table/utils/tableHeight.spec.ts`.
  Verify: it fails before 7.2 (module missing).
- [x] 7.2 Add `components/table/utils/tableHeight.ts` (arrow functions, `TableHeightOptions`
  interface, constants 47 and 63 with the token arithmetic in their doc) and export the function,
  type and both constants from `src/index.ts`. Verify: 7.1 passes; `pnpm --filter @muzakit/ui
  type-check` passes.
- [x] 7.3 Add a layout case to `VTable.layout.spec.ts`: a table with toolbar and pagination
  measures `TABLE_TOOLBAR_HEIGHT` and `TABLE_PAGINATION_HEIGHT`. Verify: it passes, and fails if
  either constant is changed by 1.
- [x] 7.4 Rename `FULLSCREEN_MODAL_ID` to exported `TABLE_FULLSCREEN_MODAL_ID` in
  `composables/useTableFullScreen.ts`, doc comment pointing at `useModalRegisterer()` (design.md,
  Decision 7), re-export from `src/index.ts`. Add a case to `useTableFullScreen.spec.ts`: after
  entering fullscreen, `useModalRegisterer().getZIndex.value(TABLE_FULLSCREEN_MODAL_ID)` equals the
  composable's `zIndex`. Verify: it passes.
- [x] 7.5 Document both helpers in the table `README.md` and the `vtable` skill's quick reference;
  CHANGELOG "Added" entry. Verify: `pnpm --filter @muzakit/ui test:types` still passes.

## 8. Demo and verification

- [ ] 8.1 Add `/table-demo` entries in `apps/muzakit-dashboard/src/pages/TableDemoPage.vue`: a
  dependent-mode tree table with collapsed parents, an empty table with a custom `#empty-state`,
  a toolbar with search and filters, a `rowHeight` 64 table, and a table sized by `tableHeight`.
  Verify: the page renders without console errors.
- [x] 8.2 Run the cold build and every check in `ui-component-migration.md` § Verify, plus
  `test:unit`, `test:types` and `test:tokens`. Verify: all green, output quoted in the handoff.
- [ ] 8.3 Check `/table-demo` and `/` at 390, 768, 1280, 1920 and 3840px wide, in light and dark:
  the resting shadow, the scrollbar idle / scrolling / hovered (Safari too), the search width beside
  filters, header and checkbox column at `rowHeight` 64, the empty state. Verify: screenshots shared
  with the owner.

## Workflow follow-up

- After merge, archive the change and sync `ui-table` into `openspec/specs/`.
- so-platform, after the move: delete `:modern` on VTable, DeltaValue and TablePeriodSelect, and
  import `tableHeight` / `TABLE_FULLSCREEN_MODAL_ID` from `@muzakit/ui`.
