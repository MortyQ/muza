# Tasks

Each group is one block and one commit. The dashboard only; `@muzakit/ui` is untouched.

## 1. Shell — `feat(dashboard): add the component guide shell`

- [x] 1.1 `features/component-docs/types.ts` (`DocsCategory`, `DocsSection`) and `constants.ts`
  (category list with title, intro, icon; empty section lists). Verify: `vue-tsc --noEmit` passes.
- [x] 1.2 `DocsCategoryPage`, `DocsSection`, `DocsOnThisPage` and `composables/useActiveSection.ts`
  (Decision 4, 5). Verify: lint passes; the composable has an explicit return type.
- [x] 1.3 Routes: one per category under the **Components** `menuGroup`, generated from the
  category list; redirects for `/components-demo` and `/table-demo`; route names added. Verify:
  the sidebar shows the group with eight items, and both old URLs redirect.

## 2. Move the demos — `feat(dashboard): split the demos into the guide's categories`

- [x] 2.1 Move each section of `ComponentsDemoPage.vue` into `features/component-docs/demos/<category>/`
  as one file per component (Decision 2), with no behaviour change, and move the existing
  `pages/components-demo/*Demo.vue` files there. Verify: `vue-tsc` and lint pass.
- [x] 2.2 Move the table examples from `TableDemoPage.vue` and `pages/table-demo/` into
  `demos/table/`, one per section. Verify: `vue-tsc` passes.
- [x] 2.3 Fill the registry: every section with its id, name and one-sentence summary taken from
  the component's JSDoc or spec. Verify: every former heading has a home; a script or grep shows
  no demo file left unreferenced.
- [x] 2.4 Delete `ComponentsDemoPage.vue`, `TableDemoPage.vue`, `pages/components-demo/` and
  `pages/table-demo/`. Verify: cold `pnpm build` is clean, `vue-tsc` and eslint pass.

## 3. Check — `test(dashboard): verify the component guide in the browser`

- [x] 3.1 Open every category in light and dark at 390, 1280 and 1440px: no horizontal scroll,
  sections line up with the title, on-page list sticky at 1280+ and a select below.
- [x] 3.2 Deep link `/components/inputs#vselect` lands on the heading; scrolling moves the active
  mark; choosing an entry updates the hash.
- [ ] 3.3 Every example still works as it did on the old pages (open each overlay, toggle each
  control once).
