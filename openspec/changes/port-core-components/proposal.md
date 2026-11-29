# Proposal

## Why

muzakit is moving into `so-platform/libs` and will replace `@app/core` there. The source is
so-platform's `origin/dev` (9e7c9b8cf). Since core took
muzakit's look (core commits 1648ca12a, 6cb3c3236, 2026-10-09) it has grown components and
behaviour that muzakit lacks: a page loader, a stepper, a side dock, filter and bulk-list inputs,
a file card with a lightbox, an action menu, a bulk action bar, route-driven tabs, and a handful
of fixes to shared components. Screens in so-platform already use them, so `@muzakit/ui` has to
offer them before it can stand in for core.

The port takes **behaviour and API** from core and **visuals** from muzakit. Core's legacy
branches, its `modern` prop and `useCoreDefaults` / `provideCoreDefaults` are not ported. Where
an existing muzakit component already does what core does, nothing is ported.

## What Changes

**New components in `@muzakit/ui`**

- `VPageLoader` (feedback): a self-building page skeleton for a whole-page wait. It holds back
  for a short delay so fast loads never flash, and a second loader that takes over continues
  the first one's animation.
- `VStepper` (feedback): a step progress indicator. It has `default` and `inline` sizes, a
  `complete` state, and `active`, `loading` and `error` statuses. Without `v-model` it only
  displays; with `v-model` it also navigates: Back, Skip and Next in the line, a `beforeNext`
  guard, invalid and optional steps, clickable done steps, `sticky`, and navigation slots.
- `VSideDock` (layout): a non-modal panel docked to the right edge, collapsed to a strip with a
  badge and an indicator. It is a column on wide screens, an overlay on mid widths and a sheet on
  phones.
- `VFilterPopover` (inputs): segmented filter groups bound to one filter object, with a trigger
  summary, a count, and removable chips.
- `VBulkInput` + `VBulkInputEditor` (inputs): one field that takes either a single identifier or
  a pasted list, plus the list parsing helpers.
- `VCopyButton` (base): copies a value and confirms with a tooltip.
- `VActionMenu` (overlay): a keyboard-navigable action menu.
- `VLightbox` (overlay): a full-size image or video preview.
- `VBulkActionBar` (overlay): a floating bar for a table selection.
- `VUnsavedChangesModal` (overlay): a controlled "discard changes?" dialog. muzakit's
  `NavigationGuardModal` becomes a router-bound wrapper around it.
- `VFileCard` + `VFileTypeIcon` (new `media` category): a file or media tile with a preview,
  overlay actions, selection, and a menu.

**New tokens**

- `--ui-media-scrim` and `--ui-media-foreground` in `@muzakit/config`'s `theme.css` (both themes)
  and `tokens.css`. They give a theme-independent role for controls that sit on top of an
  image.

**Merged into existing components (no new component)**

- `VTab` takes core `VTabs`'s additions:
  - route mode (tabs with `to`);
  - a `count` per tab;
  - a skeleton only while no tabs have arrived, and a loader in an empty panel;
  - `reset` and `actionsTargetId` props;
  - ids namespaced per instance, and an `activeTabId` that falls back to a valid tab;
  - manual keyboard activation: arrows move focus, Enter and Space select.

  The last change is a **behaviour change**: arrow keys no longer select a tab. The rest is
  additive.
- `VThemeSwitcher` stays. Core's `VThemeToggle` is its `toggle` variant, and only core's
  reduced-motion rule for the thumb is taken. Core's `useTheme` store is not ported. muzakit's
  `useTheme` in `@muzakit/utils` stays.

**Updates to existing components**

- `VModal`: an optional `description` line under the title, wired to `aria-describedby`.
- `VInput`: an `attachedEnd` prop, so a control can sit flush against the field's end (used by
  `VBulkInput`). It also gets a required marker (below).
- `VSegmentedControl`: a `wrap` prop, which lets segments flow onto new rows with the pill
  following them.
- `VSwitch`: it is fully controlled. If the parent refuses a change, the native box stays on
  the model value.
- `VDatepicker`:
  - its menu teleports to `body`, so a modal body no longer clips it;
  - the floating label animates by transform only.
- `VFloating`: teleported content is clamped horizontally inside the viewport with an 8px margin.
- `VTooltip`: positioning uses the tooltip's measured width, not a 200px floor.
- `VSelect`: a disabled option keeps the list's surface instead of vue-multiselect's light-grey
  fill, so it stays readable in the dark theme.
- `VAvatar`: an optional `tone` that overrides the name hash.
- `VAccordion`: an `#actions` slot on the header line, outside the toggle button, and a `#title`
  slot.
- `VDrawer`: a `#subheader` slot pinned under the title while the body scrolls.
- `VInput`, `VSelect` and `VDatepicker` take a `required` prop. It draws an asterisk in the
  label and sets `aria-required`. A `required` rule on `validation` implies it.

**Not ported, and why:**

- **Already in muzakit:**
  - `utils/formatters.ts` and `utils/heatmap.ts`: `@muzakit/utils` exports every core
    formatter, and a token-based `getHeatMapColor`.
  - From 2df9d1b16: VAvatar, VChip, VDate, VTag, VLoader, VProgressBar, DragNDrop, VCheckbox,
    VFileUpload, VListEditor, VAccordion, VAnimatedBackground, VCard, VInfoNotice,
    VScrollPanel and VDrawer. These are restyles, or behaviour muzakit already has. (The
    later VAvatar, VAccordion and VDrawer additions on `origin/dev` are ported, above.)
  - From f36d43f02: the dark-theme selector fixes in VTag, VChip and VLoader. muzakit's
    versions read themed tokens and have no `:global([data-theme])` rule to fix.
- **Fixed differently in muzakit already:** d1068139c (select chip icon) and 13f47d054 (button
  hover shadow).
- **Duplicates:**
  - `VToggleGroup` is a single-select segmented control, and `VSegmentedControl` is a superset
    of it.
  - `VThemeToggle` and core's `useTheme` are covered by `VThemeSwitcher` and muzakit's
    `useTheme`.
- **Not ported on purpose:**
  - `getHeatMapTailwindColor` builds dynamic class names.
  - Core's `violet` tone on VTag, VSegmentedControl, VFileTypeIcon and VPageLoader. muzakit's
    palette has no violet on purpose.

The public API of `@muzakit/ui` grows. Every addition is optional. One existing behaviour
breaks: `VTab`'s arrow keys (see above). Each block adds its entry to `libs/ui/CHANGELOG.md`.

## Capabilities

### New Capabilities
- `ui-page-loader`: the whole-page wait indicator, with its delay, handover, placement and reduced motion.
- `ui-stepper`: the step progress indicator, display-only or navigating with `v-model`.
- `ui-accordion`: `VAccordion`'s header actions and title slots.
- `ui-drawer`: `VDrawer`'s pinned subheader.
- `ui-avatar`: `VAvatar`'s explicit initials tone.
- `ui-side-dock`: the docked, non-modal side panel and its collapsed strip.
- `ui-filter-popover`: segmented filter groups over one filter object.
- `ui-bulk-input`: the single-or-list identifier field, its list editor and parsing helpers.
- `ui-copy-button`: the copy-to-clipboard button.
- `ui-action-menu`: the action menu, its items and keyboard model.
- `ui-lightbox`: the full-size media preview dialog.
- `ui-bulk-action-bar`: the floating bar for a selection.
- `ui-unsaved-changes-modal`: the controlled discard-changes dialog and the route guard built on it.
- `ui-file-card`: the file and media tile, its type icon, and the on-media colour role.
- `ui-tabs`: `VTab`'s tab strip, route mode, counts, loading states and keyboard model.
- `ui-form-field-required`: the required marker shared by the input, the select and the datepicker.
- `ui-field-controls`: smaller behaviour additions to existing controls: the input's attached end, segmented wrap, the controlled switch, the datepicker menu, the modal description, and readable disabled select options.
- `ui-floating-position`: how teleported floating content and tooltips are placed inside the viewport.

### Modified Capabilities

None. `openspec/specs/` holds no living spec yet.

## Impact

- **Packages:**
  - `@muzakit/ui`: new components, new stylesheets under `styles/components/{category}/`, the
    `index.ts` exports, a new `media` category, and `CHANGELOG.md`;
  - `@muzakit/config`: two media tokens in `theme.css`;
  - `muzakit-dashboard`: demo entries on `/components-demo`.
  - `@muzakit/utils` is unchanged.
- **Table:**
  - `VBulkActionBar` reads the table's fullscreen modal id, so the id is exported from
    `useTableFullScreen.ts`. That one export is the only change under `table/`.
- **Tests:**
  - unit specs under `libs/ui/tests/unit/{category}/`, starting from core's;
  - token contracts under `tests/visual/tokens/{category}/`;
  - `tests/conventions.spec.ts` walks the new `media` category;
  - the theme contrast spec covers the media pair.
- **Out of scope:**
  - the table, the navigation sidebar and the palette;
  - unifying `VListEditor`'s parser with `VBulkInput`'s helpers;
  - moving `VScrollPanel` and `VComposer` to `VCopyButton`;
  - core's `VTag` and `VSegmentedControl` colour tones;
  - the GT America trial fonts and `libs/core/tailwind.config.js`;
  - the insights app shell that hosts the page loader.
