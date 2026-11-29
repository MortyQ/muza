# Design

## Context

The table lives in `libs/ui/src/components/table/` (map: its `README.md`). It is generic over its
row (`make-vtable-row-types-strict`), its styles are the partial set under `assets/styles/` with
`$`-variables for sizes only, and its subcomponents keep their own `<style scoped>` blocks (the
conventions guard skips `table/`, `testing.md`).

core's table is the same code three months on, split by a `modern` prop: legacy rules everywhere,
modern rules in `_modern.scss` under `.v-table-wrapper--modern`. That modern chrome **is** muzakit's
chrome as of 2026-10-09 (core `1648ca12a`). muzakit has since put every value on tokens
(`tighten-ui-design-system`) and taken so-platform's palette (`port-so-platform-palette`).

Repo skills that apply: `vtable` (whole change, including `internals.md` for groups 1, 2 and 6),
`emil-design-eng` (groups 3–6, the visual judgement in group 8). `use-api` does not apply.

No new component and no new subfolder. One new file, `table/utils/tableHeight.ts`, beside
`storage.ts` and `columnState.ts`.

## Inventory

Every core table commit in scope, and every one after 2026-10-09
(`git log --since=2026-10-09 -- libs/core/src/components/table libs/core/src/utils/tableHeight.ts`):

| core commit | What it does | In muzakit today | This change |
|---|---|---|---|
| `2df9d1b16` `_modern.scss`, compact scale | 13/18 body, 11/16 header, 30px controls, derived cell padding, 20px expand button, 40px rows | Yes, on tokens (`_variables.scss`, `_cell.scss`, `constants.ts`) | Nothing |
| `2df9d1b16` `useTableModern`, `TABLE_MODERN_KEY` | Icon sizes and `modern` on VButton / VInput per mode | Icon sizes already the modern ones; one look | Not ported |
| `2df9d1b16` fixed 36px header, 40px checkbox column | `rowHeight` sizes body rows only | Header = row − `--ui-space-xs`, checkbox = row | Group 6, **Q1** |
| `2df9d1b16` `getRowStyles` removal, `_row.scss` virtual rule | Dead code removal | Already absent | Nothing |
| `2df9d1b16` DeltaValue modern | Tabular 13/500 value over 11/500 delta | Yes (`styles/components/table/delta.scss`) | Nothing |
| `2df9d1b16` TableEmptyState modern | 40px icon, 15/22 title, 13/18 description | Yes | Nothing |
| `2df9d1b16` TablePeriodSelect `modern` | Select chrome follows table | One look | Not ported |
| `2df9d1b16` / `e54b34ab3` toolbar search | `min-w-[300px]` → `max-w-[280px]` | `max-width: 25rem` (400px) | Group 5, **Q2** |
| `2df9d1b16` / `959905674` useTableSelection | Select-all cascades in dependent mode | No | Group 1 |
| `2df9d1b16` types/props `modern`, `rowHeight` doc | Prop and doc | `rowHeight` already the real row height | Not ported |
| `4c473b294` pinned-column separator | 1px accent 55%, 85% on row hover | Yes (`_fixed.scss`, `color-mix(in oklch, …)`) | Nothing |
| `943a05344` card elevation | Wrapper `lg` → `sm` | Wrapper on `--ui-shadow-lg` | Group 3 |
| `0c34b8666` scrollbar while scrolling | 800 ms flag, preset tokens | Yes (`a9f61fd`), simpler | Group 4, delta only |
| `83d9cb40b` `utils/tableHeight.ts` | Viewport-filling height | No | Group 7 |
| `382bfe6b0` column picker types | Registry, `columnPicker.types`, `visibleColumns` expose | Yes (`constants.ts`, muzakit names `muted` / `danger`) | Nothing |
| `382bfe6b0` `TABLE_FULLSCREEN_MODAL_ID` | Exported registry id | Private `FULLSCREEN_MODAL_ID` | Group 7 |
| `0cb50d1b0` empty state replace | `#empty-state` replaces the copy | Appended under the copy | Group 2 |
| `8f199e9aa` `_modern.scss` search column | Column stops at 298px; full width ≤ 500px | Full width ≤ 500px already | Group 5 |
| `984b27051` toolbar divider | No title, no divider | muzakit draws no divider | Nothing |
| `cba7130dc` app-level modern default | `useCoreDefaults` | One look | Not ported |
| `ede5195d8`, `994939054`, `a08fd3dc7`, `e9dc93325`, `43027acd7` | core's legacy `theme()` → semantic tokens | Already `--ui-*` | Nothing |
| `TableCellContent.vue` (core `ce7d6c2a1`) | Expand button + text wrapper | — | Not ported: imported by nothing in core except the barrel |
| `TableCellValue.vue` | Total-row value with a `title` | Inlined in VTable's total row and `TableCell` (`metadata.titleText`) | Nothing |

## Goals / Non-Goals

**Goals:**
- Port each behaviour in the "This change" column, with core's tests as the starting point where
  core has them.
- Keep the `TData` generic, the cast on `defineEmits`, and `tests/types/table-row-typing.test-d.ts`
  green; no new public type widens to `Record<string, unknown>`.

**Non-Goals:**
- No second look, no `modern` flag, no app-level defaults.
- No restyling. Where a group touches CSS it changes one value or one rule, on tokens.

## Decisions

### 1. Drop core's `modern` machinery entirely

**[SKEPTIC]** core consumers pass `:modern="true"` and `provideCoreDefaults(app, { table:
"modern-only" })`. Dropping the prop breaks that code at the move.

**[ADVOCATE]** muzakit has one look, and it is the modern one. A prop that can only be `true`
is dead API. The brief (owner) rules it out. `vue-tsc` on so-platform's apps will flag every
`:modern` on a VTable after the move, which is a mechanical delete.

**[VERDICT]** Not ported. The migration note for so-platform is one CHANGELOG line, not a shim.

### 2. Empty state: a native slot fallback, not core's inject

core moved `#empty-state` out of TableEmptyState's slot into `provide("tableSlots")` and rendered it
through a functional component with `renderSlot(…, fallback)`, and dropped TableEmptyState's own
default slot.

**[ADVOCATE]** A plain `<slot>` with the icon, title and description as its fallback content gives
the same semantics. Vue renders the fallback when the slot yields only comments, and that check
recurses into the fragment VTable forwards. TableEmptyState keeps its default slot, so its
standalone export keeps working, and no new key goes into `tableSlots`.

**[SKEPTIC]** The fallback check through a forwarded fragment is an implementation detail of
`ensureValidVNode`. If it ever changes, a falsy `v-if` would blank the empty state.

**[VERDICT]** Native slot fallback. The "slot that renders nothing" scenario is a unit test through
VTable itself, not only TableEmptyState, so a Vue change that breaks it fails CI. The
`.v-table-empty-state-slot` wrapper goes, which also fixes a bug: VTable always passes a default slot,
so that wrapper and its top margin render on every empty table today.

### 3. Header and checkbox sizing (core behaviour, pending Q1)

muzakit: `$table-header-height: calc(var(--v-table-row-h) - var(--ui-space-xs))`, and
`getGridTemplateWithCheckbox` defaults to `var(--v-table-row-h)`. Two layout tests pin it ("follows a
denser rowHeight with the header", "makes the checkbox column as wide as the row is tall").

**[ADVOCATE]** core's reason holds: `rowHeight` is raised to fit two-line cells, and a 60px header
and a 64px checkbox column over them read as a mistake. Header type and the checkbox do not grow
with the content.

**[SKEPTIC]** muzakit chose the derivation on purpose ("a denser `rowHeight` rescales the cell, the
header and the total together"). A *denser* table (`rowHeight` 32) keeps a 36px header over 32px
rows.

**[VERDICT]** Port core's behaviour, expressed in muzakit's sizes: VTable writes a second variable,
`--v-table-row-h-base`, from `DEFAULT_ROW_HEIGHT`; the header derives from it
(`calc(var(--v-table-row-h-base) - var(--ui-space-xs))`, 36px, unchanged at the default) and the
checkbox column takes it (40px). The total row keeps following `--v-table-row-h`, because it is a
body row. Held for the owner as Q1: if the answer is "keep the derivation", group 6 is dropped and
the "Header height and checkbox column" requirement is removed before apply.

### 4. Scrollbar: port the delta, not core's tokens

core's `--table-scrollbar-track / -thumb-idle / -thumb` come from so-platform's preset, and its
values (transparent track, transparent idle thumb, 50% secondary text while scrolling) are what
muzakit's `--v-table-scrollbar-thumb` already does with `--ui-foreground-muted`.

**[VERDICT]** Keep muzakit's variable. Add only:
- `::-webkit-scrollbar-thumb:hover` and `:active` set the thumb to the scrolling colour, so Safari
  shows a thumb the pointer is on. Chrome and Firefox read `scrollbar-color`, which has no hover
  state; they show it during the drag because a drag scrolls.
- `@scroll.passive` on the container.

core's timer cleanup on unmount is not needed: `useDebounceFn` only writes a ref.

### 5. Toolbar search width (pending Q2)

**[SKEPTIC]** muzakit's 400px cap is a visual decision, and visuals are muzakit's.

**[ADVOCATE]** core's 280px came with a layout reason: filters in `#toolbar-filters` sat ~120px
away from the search. That is behaviour of the slot, not a look.

**[VERDICT]** `.v-toolbar-search-split { max-width: 17.5rem }` (a width, not spacing, so a literal
is allowed), the existing ≤ 500px container rule keeps it full width. Q2 asks the owner to confirm
280 over 400.

### 6. `tableHeight` lives in `libs/ui`, not `@muzakit/utils`

**[ADVOCATE]** for `@muzakit/utils`: it is a pure function and the brief puts helpers there.

**[SKEPTIC]** It is not a formatter. Its two constants are the measured heights of VTable's own
toolbar row and pagination bar; they change when the table's SCSS changes, in the same package.

**[VERDICT]** `libs/ui/src/components/table/utils/tableHeight.ts`, exported from `src/index.ts`. A
browser layout test measures both bars against the constants (today 47px: 30px control +
2 × `--ui-space-md` + 1px border; 63px: 30px + 2 × `--ui-space-xl` + 1px), so a token change that
moves them fails CI instead of drifting.

### 7. `TABLE_FULLSCREEN_MODAL_ID`

Renamed and exported from `useTableFullScreen.ts`, re-exported from `src/index.ts`. The doc comment
says to read it through `useModalRegisterer()`: `useModal(id)` with its default
`autoUnregister: true` would unregister the shared entry when the caller unmounts, which is exactly
the leak `useTableFullScreen` avoids with `autoUnregister: false`.

## Risks / Trade-offs

- [`#empty-state` behaviour break] A consumer that appended a CTA under the default copy loses the
  copy. → None in this repo (grep); CHANGELOG marks it **BREAKING**; the migration is to put the
  copy in the slot.
- [Card elevation] A table placed directly on the page loses some lift. → It still has its subtle
  border; the dark theme's elevations carry the 5% top line. Checked by eye in group 8.
- [Q1 undecided at apply] → Group 6 is last before verification and nothing earlier depends on it.

## Migration Plan

Additive except `#empty-state` and, if Q1 is accepted, header height at non-default `rowHeight`.
For so-platform after the move: delete `:modern` on VTable, DeltaValue and TablePeriodSelect, and
replace `tableHeight` / `TABLE_FULLSCREEN_MODAL_ID` imports from `@app/core` with `@muzakit/ui`.
Rollback is a revert per block.

## Open Questions

- **Q1 (blocks group 6).** Should the header and the checkbox column stop following `rowHeight`
  (core), or keep deriving from it (muzakit today)? Recommendation: follow core (Decision 3).
- **Q2 (blocks group 5).** Toolbar search column cap: core's 280px, or muzakit's 400px?
  Recommendation: 280px, for the filters slot.
- **Q3 (later, not this change).** `TableEmptyState` and `VEmptyState` overlap. Merge them after the
  move, or keep the table's own?

## Resolved (owner, 2026-11-27)

- Q1: follow core; the header and the checkbox column stop following `rowHeight`.
- Q2: 280px.
- Q3: deferred, not in this change.
- `TABLE_FULLSCREEN_MODAL_ID` is also exported by `port-core-components`; whichever change lands first adds it, the other skips that step.
