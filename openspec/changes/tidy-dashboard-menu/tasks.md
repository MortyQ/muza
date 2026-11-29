# Tasks

## 1. Clean up — `refactor(dashboard): drop the placeholder menu pages`

- [x] 1.1 Delete `mockRoutes.ts`, `MockPage.vue`, `AnalyticsPage.vue`, their route names and
  registrations. Verify: `vue-tsc` passes; the sidebar lists Home and Components only.
- [x] 1.2 Add `pages/ProfilePage.vue` at `/profile` (`showInMenu: false`) from the auth store, and
  point the workspace menu's Profile action at it. Verify: the action opens the page.

## 2. Table sub-pages — `feat(dashboard): split the table guide into four pages`

- [x] 2.1 Registry: optional `pages` on a category; Table gets Structure, Selection, Data, Layout
  (design Decision 1). Verify: every table section is on exactly one page.
- [x] 2.2 Routes under `menuGroup: "Components/Table"`, redirect `/components/table` and
  `/table-demo` to `/components/table/structure`. Verify: `vue-tsc` and eslint pass.

## 3. Check — `test(dashboard): verify the menu in the browser`

- [x] 3.1 Sidebar at 1440 and 390 in both themes: three levels expand, the active path is lit on
  each table page, redirects land, Profile opens from the workspace menu.
