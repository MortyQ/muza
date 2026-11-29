---
name: vtable
description: Use when rendering, configuring or debugging a VTable from @muzakit/ui in any app — defining columns, cell slots, pagination, sorting, selection, row actions, empty/loading states — or when hitting TS4104 / "readonly array" / "not assignable to ExpandableRow[]" on the data prop, or pages not syncing. Also the entry point when modifying VTable itself under libs/ui/src/components/table.
---

# VTable

`VTable` is the shared data table in `@muzakit/ui`, used by every app. This skill covers **consuming**
it. Changing the component itself is a different job — see [Extending VTable](#extending-vtable).

Source of truth for the contract: `libs/ui/src/components/table/types/props.ts` (`TableProps`,
`TableEmits`) and `types/index.ts` (`Column`, `PaginationConfig`). Read those before inventing a prop.

## Quick reference

| Need | How |
|---|---|
| Columns | `:columns="Column[]"` — `{ key, label, width?, align?, sortable?, format?, fixed? }` |
| Rows | `:data="rows"` straight from the composable (`ComputedRef<T[]>`) — no copy, see gotcha below |
| Custom cell | `<template #cell-<columnKey>="{ value, row, rowIndex }">` |
| Row click | `@row-click="(row) => …"` — `row` is your row type, inferred from `data` and `columns` |
| Loading | `:loading="true"` — renders the built-in overlay; don't hand-roll one |
| Empty state | built in (`TableEmptyState`) — don't wrap the table in your own `v-if="!rows.length"`. `#empty-state` **replaces** the default icon, title and description (put the copy in the slot if you still want it); a slot whose content renders nothing (falsy `v-if`) keeps the default |
| Fixed column | `fixed: "left" | "right"` on the column |
| Actions column | a normal column with `width: "flex"` + a `#cell-actions` slot |
| Alignment | numbers `align: "right"` (cells set tabular figures, so digits line up), labels left; a status pill may sit centred |
| Selection | `v-model:selected-rows` + `:multi-select="MultiSelectConfig"` |
| Sorting | `:sort="{ type: 'front' | 'server', multiple }"`, `v-model:sort-state` |
| Page size | `v-model:page-size` — bind when the size *is* a request `limit` |
| Toolbar search | `toolbar.search` + `v-model:search` — the built-in input debounces itself; the column stops at 280px so `#toolbar-filters` sits beside it |
| Row height | `rowHeight` sizes body rows only; the header and checkbox column stay at the default row's size |
| Fill the viewport | `:height="tableHeight(offset, { toolbar: true, pagination: true })"` — `offset` is the page chrome outside the table; `TABLE_TOOLBAR_HEIGHT` / `TABLE_PAGINATION_HEIGHT` are budgeted for you |
| Overlay above fullscreen | `useModalRegisterer().getZIndex.value(TABLE_FULLSCREEN_MODAL_ID)` — never `useModal(id)`, which would unregister the shared entry on unmount |

Defaults worth knowing: `virtualized: true`, `rowHeight: 50`, and **`sort` defaults to
`{ type: "server", multiple: true }`** — a table that "doesn't sort" is usually one that expected
client sorting but never got `sort: { type: "front" }`.

## Gotcha 1 — `data` is a mutable array

`TableProps.data` is `ExpandableRow[]`. A readonly array does not assign to it (TS4104). **Do not
copy the rows into a `computed` to get around it** — `computed(() => [...rows.value])` is banned
(TypeScript Rule 15a). Give the rows the right shape at the source and bind them directly:

```ts
// ✅ correct — the table owns its data; the composable returns ComputedRef<ProductRow[]>
const { rows, loading, pagination } = useProducts();
```

```vue
<VTable :columns :data="rows" :loading :pagination />
```

```ts
// ❌ banned — a copy whose only job is the type
const tableData = computed(() => [...rows.value]);
```

If TS4104 appears, the source is wrong: make the composable return `T[]`, or — when the rows arrive
as a readonly prop — move the composable into the component that renders the table, so it owns its
data. A `computed` is fine only when it transforms the rows (filter, map, sort, slice).

## Gotcha 1a — declare the row type, and type the columns with it

`VTable` is generic over its row (`TData`), inferred from **both** `data` and `columns`. Rows then
come back typed everywhere — `cell-*` slots, `sortValue` / `cellClass` / `cellStyle`, `row-click`,
`update:selected-rows` — with no cast.

```ts
interface OrderRow extends ExpandableRow {   // or a `type` alias of an object shape
  id: number
  status: OrderStatus
  revenue: number
}

const columns: Column<OrderRow>[] = [ … ];   // not `Column[]`
const { rows } = useOrders();                // ComputedRef<OrderRow[]>
```

```vue
<VTable :columns :data="rows" @row-click="(row) => open(row.id)">
  <template #cell-status="{ row }"><VTag :color="STATUS_TONE[row.status]" … /></template>
</VTable>
```

Two traps:

- **`columns: Column[]` widens the inference** back to `Record<string, unknown>`, so `row.status`
  in a slot is `unknown` again. Type the column list with the row.
- **A plain `interface` without an index signature does not satisfy `TData`**
  (`extends Record<string, unknown>`). Extend `ExpandableRow` or use a `type` alias. An
  `ExpandableRow` reads every undeclared field as `unknown`, so declare what you read.

## Gotcha 2 — every row needs a stable `id`

Rows are keyed by `row.id`, never by index: index keys make Vue reuse components across different
rows at the same position and leak state. VTable auto-assigns an `id` to rows missing one, but if
your rows already have a natural id, make sure it lands on the `id` field.

## Gotcha 3 — pagination is built for the server

`pagination?: PaginationConfig` is documented in the source as **server-side only**. `total` is its
only required field: `page` and `pageSize` are outranked whenever an owner exists (`v-model:page` /
`useTablePage()` for the page, `v-model:page-size` for the size), so passing them there is dead
weight. `showSizeChanger` defaults to whether `pageSizeOptions` was passed — hand it the options
and the changer appears.

There are three coexisting page modes — pick one deliberately, mixing them breaks sync:

| Mode | Wiring | Use when |
|---|---|---|
| 1 | `@request` only, no `page` prop; display driven by `props.pagination` | server pagination, table owns the page |
| 2 | `v-model:page` | you own the page ref |
| 3 | `useTablePage()` injection via `TABLE_PAGE_KEY` | linked tables (`useLinkedTables`) |

**There is no built-in client-side pagination mode.** When the endpoint has no `page`/`offset`, ask
what its `limit` means before writing anything — the answer picks the pattern, and the wrong one
ships a pager that lies.

### Case A — `limit` caps the newest N, older rows are unreachable

Do not paginate. Bind `v-model:page-size` to the `limit`, and the pagination bar's size changer
*becomes* the limit control: one fetch, one page, and the "Showing 1–50 of 50" line is the whole
truth. A pager offering "page 2 of 3" over 50 fetched rows implies a page 2 on the server; there
isn't one.

```ts
// constants.ts — one number is both the request limit and the page size
export const DEFAULT_LIMIT = 50;
export const LIMIT_OPTIONS = [25, DEFAULT_LIMIT, 100, 200];
```

```ts
// the table component — no @request handler, the model carries size changes
const limit = defineModel<number>("limit", { required: true });
```

```vue
<VTable
  v-model:page-size="limit"
  :data="rows"
  :pagination="{ total, pageSizeOptions: LIMIT_OPTIONS }"
/>
```

`page`, `pageSize` and `showSizeChanger` are all absent on purpose — see Gotcha 3.

### Case B — the endpoint returns the whole set and `limit` is a safety valve

Then paging in memory is real, and it is **mode 3**: `useTablePage` owns the page, the slice is a
computed. Do not reach for mode 1 — `@request` plus a local `ref(1)` plus a reset watcher is three
copies of what `useTablePage` does in one line (Rule 11 in `composables.instructions.md`).

The page lives in the composable, beside the filters that reset it:

```ts
const total = computed<number>(() => orders.value?.length ?? 0);

// `total` belongs in resetOn: a refetch returning a shorter list would otherwise leave the page
// pointing past its end. A refresh returning the same count keeps the reader where they were.
const page = useTablePage([status, brandShortName, total]);

const rows = computed<Order[]>(() => {
  const start = (page.value - 1) * PAGE_SIZE;
  return (orders.value ?? []).slice(start, start + PAGE_SIZE);
});
```

```vue
<!-- No `page` in the config — the injected ref outranks it (`pageRef`, libs/ui/src/components/table/VTable.vue:332) -->
<VTable
  :columns
  :data="rows"
  :pagination="{ total, pageSize: PAGE_SIZE }"
/>
```

`useTablePage` calls `provide()`, so the composable holding it is callable only from a component's
setup, and the VTable must be a descendant of that component.

Bonus: `.slice()` on a `ReadonlyArray` returns a mutable `T[]`, so this also resolves Gotcha 1 with
no extra copy.

Be honest in the UI when a `limit` caps the result set — rows past the cap are invisible, and a
pager reading "page 1 of 10" hides that there was ever an 11th page. Case A exists precisely so
that sentence has nothing left to warn about.

## Emits

`row-click`, `update:selected-rows`, `expand-click`, `update:sort-state`, `update:page`,
`update:pageSize`, `update:search`, `update:highlight-state`, `request` (unified server-side
payload: page, sort, …), `sort` (client sort), and toolbar events `toolbar:refresh`,
`toolbar:reset-sort`, `toolbar:export`.

Use `request` for server-side operations — it carries page and sort together, so you don't need to
listen to `update:page` and `update:sort-state` separately and race them. What it is *not* for is
anything a model already carries: with `v-model:page-size` bound, a `@request` handler that reads
`payload.pageSize` is a second path to the same state.

## Common mistakes

| Mistake | Fix |
|---|---|
| `computed(() => [...rows.value])` to silence TS4104 | Banned (TS Rule 15a) — return `T[]` from the composable and bind `:data="rows"` |
| Custom empty state wrapper around the table | VTable already renders one |
| Custom loading spinner beside the table | Pass `:loading` |
| Raw `<span>` badge for a status cell | `VTag` in a `#cell-<key>` slot, `variant="outline"` in tables |
| Expecting client sort out of the box | `sort` defaults to `server` — pass `{ type: "front" }` |
| Mixing `v-model:page` with `@request` paging | Pick one page mode |
| `@request` handler reading `payload.pageSize` next to `v-model:page-size` | Drop the handler — the model already carries it |
| Own debounce around the toolbar search box | The built-in `VInput` debounces (800 ms) |
| Index as row key | Rows key on `row.id` |

## Extending VTable

Only when editing files under `libs/ui/src/components/table/**` — adding a prop, emit, composable,
subcomponent or SCSS partial. **Read `internals.md` in this skill directory** for the component and
composable contracts, extension points and forbidden patterns.

Do not load `internals.md` merely to render a table in an app — it is ~850 lines of internals and
answers none of the questions above.

Two caveats when you do:
- `internals.md`'s SCSS file list is stale. `libs/ui/src/components/table/README.md` has the
  current filenames; use `internals.md` for composable and component contracts.
- `VTable.vue` is generic (`<script generic="TData …">`). Internals pass a bare `Column`; column
  callbacks are **method signatures** on purpose (bivariant), so a `Column<Product>` fits there.
  Turning one back into a function-typed property breaks that. The contract is pinned by
  `libs/ui/tests/types/table-row-typing.test-d.ts` (`test:types`).

For visual and interaction changes to the table, also apply the `emil-design-eng` skill, per
`.agents/claude/behavior.md`.
