# Proposal

## Why

muzakit is moving into `so-platform/libs` to replace `@app/core`. core's table took muzakit's chrome
on 2026-10-09 (core `1648ca12a`, behind a `modern` prop) and has moved on since: a handful of
behaviour fixes and two public helpers landed in core only. Before the move, `@muzakit/ui`'s VTable
has to do everything core's does, or the screens that switch over will regress.

Most of core's table work since 2026-10-09 is **already in muzakit**, because it came from muzakit
or was ported back earlier (`COLUMN_PICKER_TYPES`, `defineExpose({ visibleColumns })`, the compact
scale, the pinned-column separator, tabular figures, the 800 ms scrollbar). This change ports only
the remainder. design.md, "Inventory", lists every core commit in scope and what happens to it.

## What Changes

- **Select-all cascades in dependent mode** (core `959905674`). With parents collapsed, the header
  checkbox selects (and clears) each parent's descendants too, exactly as the parent's own checkbox
  does. Today it selects only the parents.
- **`#empty-state` replaces the default empty copy** (core `0cb50d1b0`). A consumer's slot content
  takes the place of the icon, title and description. When the slot renders nothing (a falsy
  `v-if`), the default copy shows. **BREAKING (behaviour):** content passed to `#empty-state` is
  no longer appended under the default copy. No consumer in this repo uses the slot.
- **The table rests at card elevation** (core `943a05344`). The wrapper takes `--ui-shadow-sm`
  instead of `--ui-shadow-lg`, as `ui-component-migration.md` already says a resting card should.
- **Scrollbar delta** (core `0c34b8666` vs muzakit `a9f61fd`). muzakit already shows the thumb only
  while scrolling. What core adds on top: the thumb stays visible while it is hovered or dragged
  (Safari, which reads `::-webkit-scrollbar`), and the scroll listener is passive.
- **Narrow toolbar search** (core `e54b34ab3`, `8f199e9aa`). The search column stops at 280px, so
  the `toolbar-filters` slot sits beside it; under a 500px toolbar it still takes the full row.
- **Header and checkbox column independent of `rowHeight`** (core `2df9d1b16`). Raising `rowHeight`
  for two-line cells no longer grows the header or the checkbox column. At the default row the look
  is unchanged. **Pending owner decision Q1** (design.md): muzakit derives both from the row today,
  on purpose.
- **Two public helpers for the page around a table:**
  - `tableHeight(offset, { vh, pagination, toolbar })` with `TABLE_PAGINATION_HEIGHT` and
    `TABLE_TOOLBAR_HEIGHT` (core `83d9cb40b`), for a table that fills the viewport;
  - `TABLE_FULLSCREEN_MODAL_ID` (core `382bfe6b0`), so an overlay that must sit above a fullscreen
    table reads that entry's live z-index instead of hardcoding one.
- **Not ported** (design.md, Decision 1): the `modern` prop, `useTableModern`, `TABLE_MODERN_KEY`,
  `_modern.scss`, `useCoreDefaults` / `provideCoreDefaults`, core's token re-plumbing commits, and
  `TableCellContent` / `TableCellValue`.

## Capabilities

### New Capabilities
- `ui-table`: the observable behaviour of `@muzakit/ui`'s VTable that this port pins down:
  dependent select-all, the custom empty state, resting elevation, scrollbar visibility, toolbar
  search width, header and checkbox sizing, and the page-layout helpers it exports.

### Modified Capabilities

None. `openspec/specs/` holds no living spec yet.

## Impact

- **Packages:** `@muzakit/ui` only (`libs/ui/src/components/table/**`, `src/index.ts`, tests,
  `CHANGELOG.md`); `muzakit-dashboard` gets `/table-demo` entries. `@muzakit/utils` and
  `@muzakit/config` are untouched.
- **Public API of `@muzakit/ui`:**
  - new exports `tableHeight`, `TableHeightOptions`, `TABLE_PAGINATION_HEIGHT`,
    `TABLE_TOOLBAR_HEIGHT`, `TABLE_FULLSCREEN_MODAL_ID` (additive);
  - `#empty-state` semantics change (behaviour break, above);
  - props, emits, the `TData` generic and the `table-row-typing.test-d.ts` contract are unchanged.
- **CHANGELOG:** each block adds its own entry under "Unreleased".
- **Docs:** `libs/ui/src/components/table/README.md` and `.agents/skills/vtable/SKILL.md` gain the
  two helpers and the empty-state rule.
- **Out of scope:**
  - every other core component (separate port changes);
  - core's `--table-scrollbar-*` preset tokens: muzakit's scrollbar reads `--ui-*` already;
  - the toolbar title divider (core `984b27051`): muzakit's toolbar draws no divider;
  - replacing `TableEmptyState` with `VEmptyState` (Open question Q3).
