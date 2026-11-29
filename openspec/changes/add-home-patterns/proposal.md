## Why

Home is a 1,126-line showcase of single components: a VButton matrix, VSegmentedControl, VTooltip,
VCheckbox, VSwitch, VSelect, VDrawer and VModal, one after another. The component guide now does
that job better, one page per component, so Home repeats it. What neither shows is how the
components fit together on a real screen: a filter bar driving a table, a row opening a drawer,
a form that will not let edits be lost, a block that loads, comes up empty or fails. Those are
the questions an app developer actually has.

## What Changes

- **Home becomes Patterns**: five assembled pieces of a screen, each live and each with a
  "Built from" line linking to the guide pages of the components inside it.
  1. **Filtered table** — search, a status VSelect and the header's date range driving a VTable
     (page reset through `useTablePage`, client sort), with selection raising a VBulkActionBar and
     VTable's own empty state when nothing matches.
  2. **Detail drawer** — clicking a row of the filtered table opens a VDrawer with that record. The
     body swaps on identity, not on `loading`, so it never shows the previous record under the new
     title.
  3. **KPI row** — VStat cards with VCount figures for the header's date range and granularity,
     each holding its layout with VSkeleton while it waits.
  4. **Settings form** — fields with validation, a VSwitch and a VSegmentedControl, Save and
     Cancel that only enable when something changed, a toast on save, and NavigationGuardModal
     when leaving Home with unsaved edits.
  5. **Screen states** — one block switched between content, loading, empty (VEmptyState with an
     action) and error (VInfoNotice with Retry), so the four sit side by side.
- **Data is local**: an in-memory mock with a short simulated delay, so loading states are real
  without a backend endpoint.
- **The old showcase is deleted.** Anything it showed that the guide does not is moved to the
  matching guide page first.

Not in this change: the Fustat font, a storefront/SaaS preset, Foundations, the remaining guide
families.

## Capabilities

### New Capabilities
- `dashboard-home-patterns`: the Home page as a set of assembled, live patterns linked to the
  guide.

### Modified Capabilities
None.

## Impact

`apps/muzakit-dashboard` only: a new `features/patterns/` feature, `pages/HomePage.vue` reduced to
layout, possibly a few additions to `features/component-docs` demos for cases only the old Home
showed. The Home route, its menu entry and its header filters (date range, granularity) stay. No
change to `@muzakit/ui`.
