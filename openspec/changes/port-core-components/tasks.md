# Tasks

Before apply starts, the owner answers the open questions in design.md. The required inference
(group 2) and the `VUnsavedChangesModal` labels (group 5) change what gets built.

Each group below is one block and one commit. The block loop of `.claude/review/PIPELINE.md`
applies: read `.claude/review/rules.muzakit.md` before the first block, and run
`.claude/hooks/review.sh` on each staged block.

**Every block also does these, so they are not repeated in each group:**
- **Source and tests.** Port from the core file named in the group. Core's spec under
  `libs/core/tests/unit/**` is the starting point for muzakit's unit spec under
  `libs/ui/tests/unit/{category}/`. Drop the cases that only test `modern` or legacy.
- **Token contract.** Every component that binds a colour gets one under
  `libs/ui/tests/visual/tokens/{category}/`, in both themes. Check that the contract can fail:
  point it at a hard-coded colour once.
- **Exports.** New components and types go into `libs/ui/src/index.ts`, with
  `global-components.d.ts` updated, following Step 8 of `ui-component-migration.md`.
- **CHANGELOG.** Add an entry to `libs/ui/CHANGELOG.md`.
- **Demo.** Add a demo entry on `ComponentsDemoPage.vue` (`/components-demo`).
- **Verify** with:
  - `pnpm --filter @muzakit/ui test:unit`
  - `pnpm --filter @muzakit/ui test:types`
  - `pnpm --filter @muzakit/ui test:tokens`
  - `pnpm --filter @muzakit/ui type-check`
  - `pnpm --filter @muzakit/dashboard exec vue-tsc --noEmit`
  - `pnpm exec eslint libs apps`

  Clear `libs/ui/node_modules/.vite` if a token contract reports a stale colour.

## 1. Fixes to shared components — `fix(ui): port core fixes to switch, floating, tooltip and datepicker`

- [x] 1.1 `VSwitch` is fully controlled (spec `ui-field-controls`, "Switch is fully controlled";
  core 332b26e39). Verify with a new unit case: the model is false and the parent refuses the
  click, so `input.checked` stays false, and a second click emits `true` again.
- [x] 1.2 Add `VFloating`'s horizontal viewport clamp with an 8px margin (spec
  `ui-floating-position`; core 85ff70be5). Verify:
  - core's 4 "teleported position" cases pass in `tests/unit/overlay/VFloating.spec.ts`;
  - the right-edge known-gap case in `tests/visual/tokens/overlay/VFloating.position.spec.ts`
    is inverted and passes.
- [x] 1.3 `VTooltip` positions by its measured width, and `MIN_TOOLTIP_WIDTH` is deleted. Verify
  with a unit case: a 60px tooltip on top is centred on its trigger. Record the `maxWidth`
  answer from design.md.
- [x] 1.4 Teleport `VDatepicker`'s menu to `body` before `$attrs`, and scope the `--dp-*`
  variables to `v-datepicker-menu` (core 836d8990a). Verify:
  - a unit case: a consumer's `teleport` prop wins;
  - a dark-theme token contract on the body-level menu;
  - in the browser, the menu opens unclipped inside a `VModal`.
- [x] 1.5 Make the `VDatepicker` label move by transform only (core 28e415f74, label part
  only). Verify: the existing VDatepicker unit and token specs pass, and the label raises
  smoothly in the browser.
- [x] 1.6 Give a disabled option in `VSelect`'s teleported list a transparent background over
  vue-multiselect's `#ededed !important` (spec `ui-field-controls`, "Disabled select options stay
  readable in both themes"; core f36d43f02, design Decision 12). The rule goes in
  `vselect-floating.scss` beside the existing disabled-option rule. Verify:
  - a dark-theme token contract: the disabled option's background is transparent and its row
    shows the list surface;
  - in the browser, a disabled option is readable in both themes.

## 2. Field additions — `feat(ui): modal description, required marker, attached input end, wrapping segments, accordion actions, drawer subheader, avatar tone`

- [x] 2.1 Add `description` to `VModal`, wired to `aria-describedby` (core 0cf8884ea, prop only).
  Verify with unit cases:
  - the description renders under the title;
  - without it, no element and no `aria-describedby`.
- [x] 2.2 Add `libs/ui/src/utils/required.ts` (`isFieldRequired(required, validation)`), and
  the optional `required?` member on `FieldValidation`. Verify with unit cases for:
  - explicit true;
  - explicit false over a rule;
  - inferred from a rule;
  - no validation.
- [x] 2.3 Add the `required` prop to `VInput`, `VSelect` and `VDatepicker` (core f38e3cd21):
  - an asterisk in the label and in the legend notch;
  - `aria-required` on all three.

  The asterisk reads `--ui-danger`. Verify:
  - unit cases per component for the marker and for `aria-required`;
  - a token contract for the asterisk colour;
  - every form in `apps/` checked against the owner's answer on inference.
- [x] 2.4 Add `attachedEnd` to `VInput` (core a61e35d05). Verify with unit cases: the modifier
  class is present only with the prop, and the end radii are 0 in the browser.
- [x] 2.5 Add `wrap` to `VSegmentedControl`. The pill takes `--v-sc-pill-y` and `--v-sc-pill-h`
  from the same measurement (design Decision 9; core af795ff7a). Verify:
  - a unit case for the modifier class;
  - a browser check at 390px with the selected segment on row two.
- [x] 2.6 Add the reduced-motion rule to `VThemeSwitcher`'s toggle thumb. Verify: a token or
  browser check shows no transition under emulated reduced motion.
- [x] 2.7 Add `tone` to `VAvatar` (spec `ui-avatar`; core f36d43f02). Verify with unit cases:
  an explicit tone wins over the hash, `-9.7` reads as tone 1, and an unset tone keeps the hash.
- [x] 2.8 Add the `#actions` and `#title` slots to `VAccordion` (spec `ui-accordion`; core
  f36d43f02 and the `core-accordion` delta of `pim-ai-content-setup`). The header button and
  the actions sit in a `v-accordion__head` wrapper that is `display: contents` unless actions
  are passed; spacing from `--ui-space-*`. Verify:
  - unit cases: a `VSwitch` in `#actions` toggles without opening the panel; without the slot
    no actions element renders; `#title` replaces the title but keeps the icon and chevron, and
    `header-<id>` / `header` still win over it;
  - the existing `VAccordion` unit and token specs pass unchanged.
- [x] 2.9 Add the `#subheader` slot to `VDrawer` (spec `ui-drawer`; core c3b76f1ba). The header
  drops its divider when the slot is present and the subheader carries it, using the header's
  existing border token and `--ui-space-*`. Verify:
  - unit cases: the subheader renders between header and content only with the slot, and the
    header's `--with-sub` modifier follows it;
  - in the browser, the content scrolls under a pinned subheader with one divider.

## 3. Feedback — `feat(ui): add VPageLoader and VStepper`

- [x] 3.1 Port `VPageLoader.utils.ts` (presence, handover, loop constants) to
  `components/feedback/`. Verify: core's utils spec (4 cases) passes, with presence reset in
  `beforeEach`.
- [x] 3.2 Port `VPageLoader.vue` to `styles/components/feedback/vpageloader.scss`, following
  design Decision 10. Map core's violet glow to `--ui-primary`. Verify:
  - core's component spec (about 16 cases), on fake timers, covering the delay, handover,
    status role and unmount clearing;
  - a token contract for the surfaces and the accent.
- [x] 3.3 Port the display mode of `VStepper.vue`, `VStepper.types.ts` and `VStepper.utils.ts`
  from `origin/dev` (core b6a118888, 9ed6b09e4 and the `complete` prop from 7ca9cd6f9). Use
  `styles/components/feedback/vstepper.scss`; container breakpoints follow design Decision 11.
  Verify:
  - core's display specs (about 20 cases), including inline size, `complete`, unknown `current`
    warning once, and `aria-current`;
  - a `test:types` case for `StepperProps`;
  - a token contract for the done, current and error colours.
- [x] 3.4 Add the navigation mode (spec `ui-stepper`; core f36d43f02, tests fd24bd172):
  `defineModel<string>()` deciding the mode (design Decision 11), `beforeNext`, `optional` /
  `valid` / `invalidText`, Back / Skip / Next with their labels, `StepHit` for done steps,
  `sticky`, the `#meta` / `#back` / `#skip` / `#next` / `#navigation` slots with
  `StepperNavScope`, and the `finish` / `skip` emits. The navigation card takes muzakit's
  resting-card tokens, not core's shadow. Verify:
  - core's "VStepper navigation" block (11 cases): no buttons without `v-model`, guard
    resolve / reject, string and non-Error rejections, finish and skip, invalid step, clickable
    done steps, Back, slots locked while the guard runs, a custom Next on an invalid step, and
    no navigation for an unmatched id;
  - new cases: `v-model` wins over `current`, the error clears when the step changes, Next's
    `aria-describedby` points at the hint;
  - `test:types` cases for `StepperNavScope` and the emits;
  - a token contract for the card surface, the meta label and the error message, in both
    themes;
  - in the browser, the 1280px navigation threshold and `sticky` inside a scrolling page.

## 4. Inputs — `feat(ui): add VFilterPopover, VBulkInput and VCopyButton`

- [x] 4.1 Port `VFilterPopover.vue` and `.types.ts` (core e72cc16bd). It composes `VFloating`,
  `VButton`, `VChip`, `VIcon` and `VSegmentedControl` with `wrap`. Verify:
  - core's spec (15 cases), for partial writes, a guarded setter, the summary, chips and the
    slot;
  - core's 3 type cases moved to `tests/types/*.test-d.ts`.
- [x] 4.2 Port `VBulkInput.utils.ts` and export the helpers (core b37f3801e). Verify: core's
  utils spec (19 cases) passes.
- [x] 4.3 Port `VBulkInputEditor.vue` (core 98093a1f4). Verify:
  - core's spec (9 cases): counts, duplicates, the hint, Apply, Cancel and Clear;
  - a token contract for the duplicate and hint text.
- [x] 4.4 Port `VBulkInput.vue` (core 8b0ba8924). It uses `VInput` `attachedEnd` and a
  `VFloating` template ref (design Decision 6). Verify:
  - core's spec (40 cases), on fake timers, for the draft, debounce, paste, focusout, the chip
    keyboard and clearing the timer on unmount;
  - a browser check that a click closing the popover does not reopen it.
- [x] 4.5 Port `VCopyButton.vue` to `components/base/`. Verify: core's spec (9 cases) passes,
  with the clipboard stubs from testing.md trap 11 (no vacuous pass when unsupported).

## 5. Overlay — `feat(ui): add VActionMenu, VLightbox, VBulkActionBar and VUnsavedChangesModal`

- [x] 5.1 Port `VActionMenu.vue` and `.types.ts` from `origin/dev` (core d361d0615, density
  and padding from f36d43f02) on `VFloating`'s exposed ref. Core's dev fix exists because the
  popover wrapper's padding (muzakit: `--ui-space-xl`) doubles the menu's own; here the menu
  passes `unstyled` to `VFloating` and its `role="menu"` element draws the floating chrome
  itself (`--ui-border`, `--ui-radius-lg`, `--ui-shadow-lg`, `--ui-space-2xs` padding), so no
  unscoped block is needed (design Decision 12). Verify:
  - core's specs (11 + 2 cases), for the roles, arrow wrap, Home/End, Tab closing it, and focus
    return;
  - a token contract for the danger and hover items.
- [x] 5.2 Port `VLightbox.vue` with `useModal` stacking and `useDialogFocus` (design
  Decision 8). Verify:
  - core's spec (15 cases), plus new ones for the Tab trap, focus return, and stacking above an
    open `VModal`;
  - a token contract for the backdrop and caption.
- [x] 5.3 Export `TABLE_FULLSCREEN_MODAL_ID` from `useTableFullScreen.ts`, then port
  `VBulkActionBar.vue` (design Decision 7). Verify:
  - core's spec (12 cases), for visibility, select-all, clear, `clearOn` by value and the
    fullscreen z-index;
  - a token contract for the bar surface.
- [x] 5.4 Extract `VUnsavedChangesModal.vue` with the label naming from the owner's answer, and
  render `NavigationGuardModal` through it (design Decision 3). Verify:
  - core's spec (17 cases), plus the Tab trap and focus return;
  - `NavigationGuardModal.spec.ts` passes with no edits.

## 6. Media — `feat(ui,config): add VFileCard, VFileTypeIcon and the media tokens`

- [x] 6.1 Add `--media-scrim` and `--media-foreground` to both theme blocks of
  `libs/config/src/tailwind/theme.css`, and the `--ui-media-*` wrappers to `tokens.css`
  (design Decision 5). Add the pair to `tests/unit/theme-contrast.spec.ts`, and the "Media"
  line to Step 6 of `ui-component-migration.md`. Verify: the contrast case passes at 4.5:1 or
  better, measured over white.
- [x] 6.2 Add `media` to `CATEGORIES` in `tests/conventions.spec.ts`. Verify: the spec passes
  and fails on a deliberately bad stylesheet under `styles/components/media/`.
- [x] 6.3 Port `VFileTypeIcon.vue` with the tone map in `components/media/constants.ts` (design
  Decision 4). Verify:
  - core's spec (4 cases);
  - a token contract per tone;
  - no violet.
- [x] 6.4 Port `VFileCard` decomposed as in design Decision 4, composing `VCard`, `VLoader`,
  `VActionMenu`, `VLightbox`, `VFileTypeIcon` and `useToast`. Verify:
  - core's specs (20 + 3 cases): built-in actions and their order, copy link with a toast,
    per-URL load state, selection, `aria-busy`, and no nested interactive elements;
  - a token contract for the media controls in both themes.

## 7. Layout — `feat(ui): add VSideDock`

- [x] 7.1 Port `VSideDock.vue` and `.types.ts` (core 1a4b61e2d; spec `core-side-dock`). Use
  the z-index from the owner's answer in design.md. Core has no tests, so write specs from
  every `ui-side-dock` scenario:
  - the strip label;
  - the 99+ badge;
  - the indicator;
  - `v-model:open`;
  - `keepMounted`;
  - Escape and focus return;
  - the footer only when the slot is passed.

  Verify: the spec passes, and there is a token contract for the strip, the badge and the
  indicator.
- [ ] 7.2 Check the three responsive modes on the demo (column at 1280px and up, overlay from
  768 to 1279px, sheet below 768px) and reduced motion. Verify: screenshots at 390, 1024 and
  1440px.

## 8. Tabs — `feat(ui): merge core VTabs route mode, counts and keyboard model into VTab`

- [x] 8.1 Add route mode, the mixed-tabs warning and navigation on select (core f6db68e97).
  Verify with core's route-mode cases, under a test router.
- [x] 8.2 Add `count` with `formatNumber`, and the overflow "Label (n)" (core 57f06ba19).
  Verify with unit cases for 0, for an undefined count, and for the overflow label.
- [x] 8.3 Add the skeleton only without tabs and the loader in an empty panel (core 25b1f963e).
  Verify with unit cases for `role=status` with "Loading tabs", and for the strip shown while
  loading with tabs.
- [x] 8.4 Add `reset`, `actionsTargetId`, `useId`-namespaced ids, the `activeTabId` fallback
  (exposed and passed to `tabs-right`), and manual keyboard activation. Verify:
  - `VTab.spec.ts` reconciled with core's 46 cases;
  - the arrow-key cases rewritten to the new model;
  - the dashboard's tab usages checked in the browser.

  The CHANGELOG entry for this task goes under "Changed" and names the keyboard change.

## 9. Integration check — `test(ui): verify ported core components across widths and themes`

- [ ] 9.1 On a cold build (§ Verify in `ui-component-migration.md`), walk every new and changed
  demo entry on `/components-demo` at 390, 768, 1024, 1440 and 3840px, in light and dark.
  Verify:
  - no horizontal page scroll at 390px;
  - overlays stack correctly over `VModal` and over a fullscreen `VTable`;
  - screenshots are attached to the PR.
- [ ] 9.2 Run `REVIEW_MODE=feature .claude/hooks/review.sh <<< '{}'`. Verify: no unresolved
  findings.

## Workflow follow-up

- After merge, sync the specs (`openspec-sync-specs`) and archive the change.
