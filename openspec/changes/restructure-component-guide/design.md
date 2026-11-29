## Context

`features/component-docs` today: a `DocsCategory` union of library folders, a registry of
sections per category (`constants.ts`), optional `pages` (used by Table), and three shell
components (`DocsCategoryPage`, `DocsSection`, `DocsOnThisPage`). Routes are generated in
`docsRoutes.ts` with `menuGroup` nesting. Living specs are not synced yet; this change supersedes
the category and Table-group requirements of `add-dashboard-component-docs` and
`tidy-dashboard-menu`, and sync must take this change's version.

## Decisions

1. **Registry shape: family → page → blocks.** Replace `DocsCategory` with `DocsFamily` and a
   `DocsPage` that carries either a template (`DocsTemplate`) or legacy sections:
   ```ts
   interface DocsTemplate {
     component: string            // "VButton"
     purpose: string              // one line
     importLine: string           // 'import { VButton } from "@muzakit/ui";'
     variants?: DemoLoader
     sizes?: DemoLoader
     states?: DemoLoader
     usage: { use: string[]; instead: { when: string; use: string }[] }
     props: KeyProp[]
   }
   ```
   A page may hold more than one template (Toggles: VSwitch, VCheckbox, VSegmentedControl), each
   rendered as its own block group under one header, and listed in On this page.

2. **Type-checked key props.** `defineKeyProps<C>(component, list)` takes the component and a list
   whose `name` is constrained to `keyof ComponentProps<C>` (via `ComponentProps` from
   `vue-component-type-helpers`, already a transitive dependency of `vue-tsc`; if it is not
   resolvable, a local `InstanceType<C>["$props"]` helper does the same). Each entry carries
   `type`, `default` and a one-line `description` written by hand. Types and defaults are text, so
   they can still drift; the name check catches the costly case (a prop removed or renamed).

3. **Blocks render through one component per block** (`DocsHeader`, `DocsBlock` with a title and
   a demo slot, `DocsUsage`, `DocsKeyProps` as a plain table), composed by `DocsComponentPage`.
   `DocsOnThisPage` lists blocks (and components, on multi-component pages). `DocsCategoryPage`
   stays only for legacy pages and is deleted when the last family is written.

4. **Demo files per block:** `demos/<family>/<page>/<Component>Variants.vue`, `…Sizes.vue`,
   `…States.vue`. Small, one concern each, lazily loaded as today.

5. **Families and pages** are as listed in the proposal. Assignment of the components without a
   page today: VButton, VButtonGroup → Actions/Buttons; VSwitch, VCheckbox → Form
   controls/Toggles; VToaster → Feedback/Toasts; VIcon → Display/Icons; VMeter → Display/Progress;
   VCollapse → Containers/Accordion; VDate → Display/Stats & counts; VComposer → Form
   controls/Text input; VThemeSwitcher → Navigation/Sidebar; VAnimatedBackground and VTable's
   internals are not listed (decorative / covered by Table). Pages for components without demos
   in families not written in this change show only the header, the note and Key props.

6. **URL slugs** are kebab-case titles: `/components/actions/buttons`,
   `/components/form-controls/toggles`, `/components/data/table-structure`. Redirects from every
   current `/components/<category>` and `/components/table/<page>` URL to its closest new page.

## Risks / Trade-offs

- **Hand-written copy can be wrong.** Purpose and usage lines are drawn from each component's
  JSDoc, its OpenSpec requirement and `ui-component-migration.md` (accent roles), not invented.
- **Large move.** Demos move whole; the browser pass opens every page.

## Open Questions

- Family and page names are a proposal; rename before apply if wanted.
