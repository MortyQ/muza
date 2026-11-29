## Why

The sidebar still carries placeholder groups that only existed to exercise menu nesting (Reports,
Settings) and an empty Analytics page. Now that the component guide has real pages, the third menu
level can be shown by something real, and the placeholders can go.

## What Changes

- **Removed:** Reports (Overview, Monthly, Custom, Quarterly → Q1/Q2), Analytics, and Settings
  (Profile, Team, Billing, Account → Security/Notifications), with their route names and
  `mockRoutes.ts` / `MockPage.vue` / `AnalyticsPage.vue`.
- **Profile:** one plain page at `/profile` (name, email, role and avatar from the auth store),
  not shown in the sidebar. The workspace menu's Profile action opens it.
- **Table drills one level deeper:** Components → Table → Structure, Selection, Data, Layout. The
  11 table sections are spread across these four pages; `/components/table` redirects to
  `/components/table/structure`. This is the guide's third menu level and a live example of a
  parent staying lit on its children's routes.

Not in this change: a Foundations group (tokens, typography) — it comes with the font experiment.

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `dashboard-component-docs`: the Table category becomes a group of four pages.

## Impact

`apps/muzakit-dashboard` only: routes and route names, `features/component-docs` registry,
`widgets/workspace-context` (Profile target), a new `pages/ProfilePage.vue`. Deleted:
`mockRoutes.ts`, `MockPage.vue`, `AnalyticsPage.vue`. No change to `@muzakit/ui`.
