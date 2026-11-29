# Design

## Context

Source: so-platform `libs/core/src/**` on **`origin/dev` (9e7c9b8cf)**, its tests in
`libs/core/tests/unit/**`, and its specs `core-stepper`, `core-side-dock`, `core-filter-popover`,
`core-bulk-input`, `core-tabs` and `core-modal`, plus the changes `add-core-page-loader` and
`pim-ai-content-setup` (its `core-stepper` and `core-accordion` deltas). Read every file with
`git show origin/dev:<path>`. The change was first planned from `feat/migration-tools-insights`;
`origin/dev` differs from it in 12 core files (Decision 12). The spec deltas here restate core's
behaviour in muzakit's terms.

The rules for target components are `ui-component-migration.md` (BEM, one `@use`, `--ui-*` tokens,
`--ui-space-*`, accent roles, nested radii), `conventions.md`, `vue-syntax`, `typescript` and
`testing.md`. Before each block, read `.claude/review/rules.muzakit.md`.

These rules apply to every block and are not repeated per decision:

- **Core's `modern` branches only.** Drop the `modern` prop, legacy markup and
  `useCoreDefaults`.
- **Tailwind classes in core templates become BEM elements.** A core arbitrary value such as
  `bg-violet-500/10`, `rgb(var(--color-*))` or `text-[13px]` maps to a `--ui-*` token. A value
  with no token stays a literal with `/* literal: <reason> */`.
- **Icons.** Core uses `lucide:*` everywhere except two places, and both map to what muzakit
  already uses:
  - VTabs's `mdi:dots-horizontal` becomes `lucide:ellipsis`;
  - VUnsavedChangesModal's inline SVGs become `lucide:triangle-alert` and `lucide:x`.

  VPageLoader's tick stays an inline SVG path, because it is part of the animation.
- **Formatters.** `@muzakit/utils` already has `formatNumber`, `formatFileSize`,
  `getFileExtension` and `formatDate`. Core's `utils/formatters.ts` and `utils/heatmap.ts` are
  not ported (proposal, Not ported).
- **Skills.**
  - `emil-design-eng` applies to every new component's motion and to the browser pass.
  - `vtable` applies to `VBulkActionBar`'s fullscreen stacking only.
  - `use-api` does not apply.

## Goals / Non-Goals

**Goals:**
- Every core behaviour named in the specs, under muzakit's look, with core's tests ported as
  the starting point.
- No new hue. Every colour is an existing `--ui-*` token, plus the two media tokens.

**Non-Goals:**
- Restyling existing muzakit components toward core.
- Changing `@muzakit/utils`'s formatters to core's semantics. muzakit's `formatBoolean` class
  and its `formatDate` locale handling stay as they are.

## Decisions

### 1. Core `VTabs` merges into muzakit `VTab`

**[ADVOCATE]**
- `VTabs` is a superset of `VTab`. Props, the `tabSelected` payload and slots have the same
  names.
- Merging gives one tab component.
- The new parts fix real defects in `VTab`:
  - a bare `tab-${id}` element id collides with the hash and scrolls the page;
  - two tab sets on one page duplicate ids;
  - arrows that select trigger controlled-mode confirmations while the user is only browsing.

**[SKEPTIC]**
- Manual activation changes what arrow keys do for every current consumer.
- Route mode pulls `vue-router` into `VTab`. It is already an external of `libs/ui`.

**[VERDICT]**
- Merge into `VTab`. Keep muzakit's name, its `route.hash` watcher and its optional `tabs`.
- Take every addition listed in `ui-tabs`, and core's 46 cases reconciled with `VTab.spec.ts`.
- Record the keyboard change under "Changed" in `CHANGELOG.md`.
- **Count pill:** a plain `v-tab__count` element formatted with `formatNumber`. Not `VCount`,
  which is a rolling-number display.

### 2. `VThemeToggle` and core `useTheme` are not ported

**[ADVOCATE]**
- `VThemeSwitcher`'s `toggle` variant is already core's radiogroup.
- muzakit's `useTheme` covers N themes, has an SSR guard and needs no Pinia.

**[SKEPTIC]**
- Core consumers call `useThemeStore().isDark`, `resolvedTheme` and `initTheme`, and use the
  storage key `theme-mode`.

**[VERDICT]**
- Port only the reduced-motion rule on the thumb.
- The consumer-side mapping (`isDark` becomes `computed(() => theme.value === "dark")`, and the
  storage key) belongs to the later phase that moves so-platform's apps.

### 3. `VUnsavedChangesModal` becomes the presentational layer under `NavigationGuardModal`

**[ADVOCATE]**
- The two components share about 95% of their markup and defaults.
- Core's version is controlled (`open` prop, `confirm` and `cancel` emits), so it also serves a
  drawer with a dirty form.
- muzakit's version adds the Tab trap and focus return through `useDialogFocus`.

**[SKEPTIC]**
- Core's naming is inverted: `confirmLabel` ("Keep editing") emits `cancel`.
- Core's `zIndex` prop (default 50) sits under muzakit's modal registry and under `VSideDock`.

**[VERDICT]**
- Extract `VUnsavedChangesModal` with core's props, emits and slot, unchanged for API
  compatibility. The inverted naming is listed as an open question rather than silently
  renamed.
- Stacking comes from `useModal` (its registry z-index), and `zIndex` stays as an optional
  override.
- `NavigationGuardModal` keeps its API and renders through it. Its existing spec must pass
  unchanged.

### 4. `VFileCard` is decomposed; `media` is a new category

At 785 lines, core's file breaks the decomposition rule. The planned files are:

```
components/media/
  VFileCard.vue              orchestrates: props, actions list, lightbox state
  VFileTypeIcon.vue
  file-card/
    FileCardThumbnail.vue    preview / poster / type icon, the expand button, load state
    FileCardOverlay.vue      overlay action buttons, select checkbox, lock mark
    FileCardFooter.vue       name, size, type label, menu slot / VActionMenu
    useFileCardActions.ts    built-in view/play and copy-link actions, ordering, lightbox subset
    useMediaLoadState.ts     per-URL load / error tracking
  types.ts                   FileCardAction, FileCardKind
  constants.ts               extension → icon/tone map for VFileTypeIcon
```

The stylesheets are `styles/components/media/vfilecard.scss` and `vfiletypeicon.scss`.
`tests/conventions.spec.ts` adds `media` to `CATEGORIES`, so the guard covers it.

`VFileTypeIcon`'s tones map onto existing tokens:
- document: info;
- spreadsheet: success;
- image: primary;
- video: danger;
- audio: warning;
- archive, code, data and script: muted or secondary foreground.

Core's violet is dropped (proposal, Not ported). The final mapping is checked by eye in both
themes during the browser pass.

### 5. Two media tokens, theme-independent

**[ADVOCATE]**
- Controls over a photo need the same scrim and the same light glyph in both themes, because
  the photo does not change with the theme.
- `--ui-foreground-inverted` flips in dark, and `--ui-overlay` and `--ui-scrim` are page
  backdrops.

**[SKEPTIC]**
- Two new tokens for one component.
- A fixed colour in the dark block looks like an oversight.

**[VERDICT]**
- Add `--media-scrim` and `--media-foreground` with equal values in both theme blocks of
  `theme.css`, each with a comment saying why, plus `--ui-media-scrim` and
  `--ui-media-foreground` wrappers in `tokens.css`. Core's values are a slate-900 wash at
  30–50% and slate-50.
- Add the pair to the theme-contrast spec: foreground on scrim at 4.5:1 or better, measured
  over white as the worst case. `VLightbox`'s backdrop and controls use the same pair.
- Document the role in `ui-component-migration.md` Step 6 under its own "Media" line.

### 6. `VBulkInput` composes, and does not extend `VFloating`

Core reads a `#content="{ close }"` slot prop that muzakit's `VFloating` lacks. muzakit's
`VFloating` already exposes `open`, `close` and `isOpen`, so `VBulkInput` and `VActionMenu` use
a template ref, and `VFloating`'s API does not grow.

`VBulkInput` needs `VInput`'s `attachedEnd` (`ui-field-controls`), so that prop lands in the
same block. The parsing helpers live in `components/inputs/VBulkInput.utils.ts`, following the
`VListEditor.utils.ts` precedent, and are exported from `index.ts`. `VListEditor` keeps its own
parser (proposal, Out of scope).

### 7. `VBulkActionBar` stacks through the modal registry

Core reads the table's fullscreen modal id. muzakit has the same id, `"v-table-fullscreen"` in
`useTableFullScreen.ts`, but does not export it. That file exports the constant as
`TABLE_FULLSCREEN_MODAL_ID` (its only change). The bar uses `useModal(id, false).zIndex + 2`
while that modal is open.

### 8. `VLightbox` joins muzakit's dialog conventions

Core's lightbox has no Tab trap and no stacking. The port:
- registers with `useModal`, so it stacks above a modal that opened it;
- uses `useDialogFocus` for the trap and the focus return;
- keeps core's document-level Escape.

This is behaviour the spec requires (`ui-lightbox`).

### 9. Fixes ported as behaviour, not as core's code

- **`VSegmentedControl` `wrap`:** muzakit measures with `getBoundingClientRect` because of its
  tooltip wrappers. It adds `--v-sc-pill-y` and `--v-sc-pill-h` from the same measurement,
  rather than core's `offsetLeft` and `offsetTop`.
- **`VDatepicker` teleport:** the menu's `--dp-*` variables must reach a body-level menu, so
  they are scoped to the `v-datepicker-menu` class instead of the field ancestor. A token
  contract checks this in the dark theme.
- **`VFloating` clamp:** core's 8px horizontal clamp. The visual spec that pins the "known gap"
  at the right edge is inverted. The bottom-edge flip stays a known gap.
- **`VTooltip`:** use the measured width and delete `MIN_TOOLTIP_WIDTH`. The `maxWidth` default
  is checked in the browser (an open question below).
- **Required marker:** `utils/required.ts` exports `isFieldRequired(required, validation)`.
  Core's `modern` argument is gone, because muzakit has one look. `required` is detected with
  `"required" in validation`; `FieldValidation` gains an optional `required?` member so no cast
  is needed.

### 10. `VPageLoader` handover state is a module singleton

The handover state is shared by every instance. That is the point: two layouts' loaders must
read as one wait. The utils file exports `resetPageLoaderPresence` for tests (testing.md trap 8).
The glow uses `--ui-primary` through `color-mix` in place of core's violet.

The loop periods (3200ms and 18000ms) are literals marked `/* literal: loop period */`, as the
motion rules require.

### 11. `VStepper`: display and navigation modes

Ported from `origin/dev` (f36d43f02 and its test commit fd24bd172), including the navigation mode:
`v-model`, `beforeNext`, `optional` / `valid` / `invalidText` steps, Back / Skip / Next with
their labels, `sticky`, the five navigation slots and the `update:modelValue`, `finish` and
`skip` emits. Navigation combines with `complete` and with the `inline` size as core does.

- **`v-model` through `defineModel`, not core's plain prop.** Core keeps `modelValue` as a prop
  plus emit, claiming `defineModel` cannot tell "unbound" apart. Core's own test is
  `modelValue !== undefined`, which `defineModel<string>()` reproduces exactly: unbound, the
  local ref is `undefined`, and every emit that could fill it renders only in navigation mode.
  So vue-syntax Rule 3 holds with no exception.
- **`StepHit`** (the functional wrapper that makes a done step a button only when clickable)
  comes over in `VStepper.utils.ts`, so display-only markup stays free of buttons.
- **Buttons** are muzakit `VButton`s with no `modern` prop: Back `neutral` with
  `lucide:chevron-left`, Skip `neutral`, Next `primary` (the primary action, so the accent is
  within its roles).
- **The navigation card** is muzakit's resting card: `--ui-surface`, `--ui-border-subtle`,
  `--ui-radius-xl`, `--ui-shadow-sm`, padding and gaps from `--ui-space-*`. Core's three-layer
  black shadow is not ported. The meta label sits on the top border like a field's legend
  (`--ui-text-xs`, `--ui-weight-strong`, `--ui-foreground-secondary`, background
  `--ui-surface`). The error message reads `--ui-danger`, the hint `--ui-foreground-muted`,
  the focus ring `--ui-ring`. A done step's hover changes its mark's surface, not a colour.
- **Breakpoints.** Core's container queries (1280 for navigation, 1080, 720 and 340px) are
  layout thresholds, not spacing, so they stay literals with a reason comment. The sticky
  `z-index: 10` stays a literal with a reason (it only has to clear the scroll container's own
  content, never an overlay).

### 12. `origin/dev` inventory: what the 12 changed files bring

`git diff feat/migration-tools-insights origin/dev -- libs/core/src`, each file checked against
muzakit's current source:

| Core file | Change on `origin/dev` | Verdict |
|---|---|---|
| `VStepper.vue`, `.types.ts`, `.utils.ts` | navigation mode | **Ported** — Decision 11, spec `ui-stepper`, task 3.3 |
| `VAccordion.vue` | `#actions` outside the header button; `#title` slot | **Ported** — spec `ui-accordion`, task 2.8. Its `multiple` requirement is already muzakit behaviour (`VAccordion` has `multiple`) |
| `VDrawer.vue` | `#subheader` slot, divider moves under it | **Ported** — spec `ui-drawer`, task 2.9 |
| `VAvatar.vue` | `tone` prop overriding the name hash | **Ported** — spec `ui-avatar`, task 2.7. muzakit already has the 8 tone classes |
| `VSelect.vue` | disabled option `background: transparent !important` | **Ported** — muzakit has the same bug: it loads `vue-multiselect.css`, whose `.multiselect__option--disabled` sets `#ededed !important`, and `vselect-floating.scss` does not override it. Spec `ui-field-controls`, task 1.6 |
| `VActionMenu.vue` | denser items; content padding set on the teleported wrapper | **Folded into task 5.1.** The density follows muzakit's tokens (`--ui-text-base` is core's new 13px already). The padding problem applies: muzakit's `v-floating--popover` pads by `--ui-space-xl`. Instead of core's unscoped override, the menu uses `VFloating`'s `unstyled` and draws the floating chrome on its own `role="menu"` element |
| `VTag.vue`, `VChip.vue`, `VLoader.vue` | `:global([data-theme="dark"]) .x` → `[data-theme="dark"] .x`; VTag dark soft fills 0.8 → 0.2 alpha | **Not needed.** The bug is Vue's `:global()` swallowing the rest of the selector, so the rule styled `<html>`. muzakit has no `:global([data-theme…])` anywhere in `libs/ui/src`, and its tag, chip and loader read `--ui-*-subtle` tokens that are already themed in both blocks |
| `VDatepicker.vue` | `validation` typed as `FieldValidation` | **Not needed** — muzakit's `VDatepicker` already uses `FieldValidation` |

## Risks / Trade-offs

- **The `VTab` keyboard change surprises a consumer.** Mitigation: a CHANGELOG "Changed" entry,
  and the dashboard's tab demos checked in the browser pass.
- **Inferring `required` from validation adds asterisks to existing dashboard forms.**
  Mitigation: an open question below. The task checks every form in `apps/` on the browser
  pass.
- **A teleported datepicker menu loses its theme variables.** Mitigation: a token contract
  for the menu in the dark theme (Decision 9).
- **`VFileCard`'s overlay controls go unreadable on a light photo.** Mitigation: the media pair
  is asserted at 4.5:1 or better over white (Decision 5).
- **The module singletons (page-loader presence, modal registry) leak between tests.**
  Mitigation: reset them in `beforeEach`.

## Migration Plan

All additions are additive except `VTab`'s keyboard model. Each block is one commit and can be
reverted on its own. The only cross-block dependency runs from blocks 4 and 5 to blocks 2 and 3
(see tasks.md).

## Open Questions

- **Required inference.** Should a `required` rule on `validation` draw the asterisk by default
  (core's modern behaviour, planned here), or only an explicit `required` prop?
- **`VUnsavedChangesModal` labels.** Keep core's inverted naming (`confirmLabel` emits
  `cancel`) for compatibility, or rename to `keepLabel` and `leaveLabel` now, before
  so-platform consumers move?
- **`VTooltip` `maxWidth`.** Its inline default `"800px"` may override the stylesheet's 20rem.
  If the browser shows it does, should the default become `undefined`, as core's modern default
  did?
- **`VSideDock` z-index.** Core puts it at 1001, between VTable's overlay (1000) and modals
  (1010+). Confirm that muzakit's registry base keeps that order. If it does not, the dock reads
  a token or the registry instead.
- **`VFileTypeIcon` tones.** The mapping in Decision 4 is a proposal. The owner may prefer fewer
  tones, such as muted for everything but images.

## Resolved (owner, 2026-11-27)

The owner accepted the planned defaults:
- Required inference: yes, a `required` rule on `validation` draws the asterisk (as planned).
- `VUnsavedChangesModal` labels: core's naming is kept for compatibility.
- `VTooltip` `maxWidth`: if the browser shows the inline default overriding the stylesheet, the default becomes `undefined`.
- `VSideDock` z-index: 1001, kept if muzakit's modal registry base keeps the order; otherwise it reads the registry.
- `VFileTypeIcon` tones: the Decision 4 mapping as proposed.
- `VStepper`: navigation mode ported from origin/dev f36d43f02.
