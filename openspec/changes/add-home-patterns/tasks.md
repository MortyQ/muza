# Tasks

## 1. Skeleton and table — `feat(dashboard): turn Home into patterns: table and drawer`

- [x] 1.1 `features/patterns/` (index, types, constants with mock orders, status options and KPI
  definitions); `useMockOrders`, `useMockOrder`, `useMockKpis` returning `data`/`loading`/`error`
  refs (design 3). Verify: `vue-tsc` passes.
- [x] 1.2 `PatternBlock` with "Built from" links resolved from the guide registry (design 2).
  Verify: an unknown component name fails `vue-tsc`.
- [x] 1.3 Filtered table (design 4). Verify: changing a filter on page 3 returns to page 1; no
  match shows VTable's empty state with the toolbar still visible.
- [x] 1.4 Detail drawer (design 5). Verify: two quick row clicks never show the first record's
  body under the second title.

## 2. The rest — `feat(dashboard): add KPI, settings and screen-state patterns`

- [x] 2.1 KPI row (design 6).
- [x] 2.2 Settings form with the navigation guard and toast (design 7).
- [x] 2.3 Screen states (design 8).
- [x] 2.4 Move what only the old Home showed into the guide (design 9), then reduce `HomePage.vue`
  to layout and delete the showcase.

## 3. Check

- [x] 3.1 Lint and `vue-tsc` on the dashboard.
- [x] 3.2 Browser: Home at 390 and 1440 in both themes; every spec scenario walked; no horizontal
  overflow, no console errors from the patterns.
