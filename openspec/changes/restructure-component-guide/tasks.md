# Tasks

## 1. Structure — `refactor(dashboard): regroup the component guide by family`

- [x] 1.1 Types and registry: `DocsFamily`, `DocsPage` (template or legacy sections), families and
  pages per design 5. Verify: `vue-tsc` passes.
- [x] 1.2 Routes `/components/<family>/<page>` with `menuGroup` nesting; redirects from every
  current guide URL (design 6). Verify: each old URL lands on a page.
- [x] 1.3 Move every existing demo under its new page as legacy sections, with the
  "coming" note. Verify: no demo file unreferenced; every exported component reachable.

## 2. Template — `feat(dashboard): add the component page template`

- [x] 2.1 `DocsComponentPage`, `DocsHeader`, `DocsBlock`, `DocsUsage`, `DocsKeyProps`;
  `DocsOnThisPage` lists blocks. Verify: lint and `vue-tsc` pass.
- [x] 2.2 `defineKeyProps` with a name check (design 2). Verify: a deliberately wrong prop name
  fails `vue-tsc` (then remove it).

## 3. Actions — `docs(dashboard): write the Actions family to the template`

- [x] 3.1 Buttons: VButton variants, sizes, states (disabled, loading), icon-only and link,
  VButtonGroup; usage; key props.
- [x] 3.2 Copy button and Action menu to the template.

## 4. Form controls — `docs(dashboard): write the Form controls family to the template`

- [x] 4.1 Text input (VInput incl. required, attachedEnd context, error; VComposer), Select,
  Date picker.
- [x] 4.2 Toggles: VSwitch, VCheckbox (incl. indeterminate), VSegmentedControl (incl. wrap).
- [x] 4.3 Bulk input, File upload, List editor.

## 5. Check — `test(dashboard): verify the regrouped guide`

- [x] 5.1 Cold build, `vue-tsc`, eslint.
- [x] 5.2 Browser: every family at 390 and 1440 in both themes; every old URL redirects; Actions
  and Form controls pages show each block working.
