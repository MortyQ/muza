# Changelog — `@muzakit/ui`

## Unreleased — UI refresh

### Added

- **`VStat`**: the one figure a block leads with. A muted label sits 2px above a strong figure in tabular digits, at 24px (`md`) or 30px (`lg`). It has `chip` and `hint` slots, and `tone="danger"` colours the figure only.
- **`VCount`**: a figure that rolls to a new value instead of jumping. It takes an already formatted string. Changed digits roll in their own column, the last digit first. Separators and currency never roll, and a length change eases the width. At rest the DOM is the plain value. Nothing moves on first paint or under reduced motion.
- **`VSkeleton`**: a placeholder at the content's own geometry. A `line` fills the exact line box of a type step, so the text that replaces it moves nothing. There are also `disc` and `block` shapes. It is `aria-hidden`; the loading region carries the status role.
- **`VEmptyState`**: one muted line and an optional `action` slot.
- **`VTable`**, brought level with so-platform's table:
  - `v-model:page-size`. Bind it when the size is a request `limit` the parent owns. It outranks `pagination.pageSize` for the pager, page changes, sorting and refresh.
  - `toolbar.actions.refresh` takes an object form, `{ mode, loading }`, so the button can spin while the parent refetches. The boolean and string forms work as before.
  - `COLUMN_PICKER_TYPES`, one registry for the order, label, icon and tone of every column picker type. `columnPicker.types` adds a consumer's own types after the built-ins, or replaces a built-in in place.
  - `toolbar-filters` and `toolbar-column-actions` slots. Filters sit on the left after the search; column actions sit on the right, before the column buttons.
  - `defineExpose({ visibleColumns })`: the columns as the user sees them, after column setup or the picker and the storage restore.
  - A column pin button in each header when highlighting is on. The row pin already existed.
  - `tableHeight(offset, { vh, pagination, toolbar })`, with `TABLE_TOOLBAR_HEIGHT` (63) and `TABLE_PAGINATION_HEIGHT` (47) and the `TableHeightOptions` type: a `height` for a table that fills the viewport minus the page chrome, with the table's own toolbar row and pagination bar budgeted. A browser contract pins both constants to the rendered bars.
  - `TABLE_FULLSCREEN_MODAL_ID`, the registry id a fullscreen table registers under, so an overlay can read its live z-index through `useModalRegisterer().getZIndex`.
- **`VWorkspaceContext`**, the sidebar's workspace and account menu, for the `#subtitle-block` slot (ported from so-platform core). Two data formats: a single `items` list under `switchHeading`, shown with two or more entries, or ordered `sections`, each a `switch` or `link` variant with its own heading, caption and optional section-level `activeId`. Sections and entries that name a `permission` show only when the host's `canAccess` grants it, and are hidden when no check is given. It emits `switch` (single list), `select` (section id, entry id), `profile`, `head-click` (with `headClickable`) and `logout`, always after the menu has closed, and has a `menu-footer` slot. Also `collapsed`, `placement`, `switching` and `activeLabel`. New types: `WorkspaceContextItem`, `WorkspaceContextUser`, `WorkspaceContextPlacement`, `WorkspaceContextSection`, `WorkspaceContextSectionItem`, `WorkspaceContextSectionVariant`.
- **`SidebarNavItem.matchNested` and `SidebarNavItem.activeOn`**, both opt-in. `matchNested` keeps an item lit while any route nested under its named route is open; `activeOn` names extra routes (a sibling details page) it stays lit on. An exact match still wins, then `matchNested`, then `activeOn`. An item that sets neither resolves exactly as before.
- **Tokens**:
  - `--ui-weight-regular` (450), `--ui-weight-medium` (500) and `--ui-weight-strong` (600);
  - `--ui-text-2xl` / `--ui-text-3xl` and their `--ui-leading-*`, for headline figures only.
- **Ported from so-platform core** (`port-core-components`):
  - `VPageLoader`: a whole-page or in-box wait. It holds back 150ms so fast loads never flash, and a loader that takes over from another continues the same animation frame.
  - `VStepper`: step progress in `default` and `inline` sizes, with a `complete` state and `active`, `loading` and `error` statuses. With `v-model` it also navigates: Back, Skip and Next, a `beforeNext` guard, `optional` / `valid` / `invalidText` steps, clickable done steps, `sticky`, and the `meta`, `back`, `skip`, `next` and `navigation` slots.
  - `VSideDock`: a non-modal panel docked to the right edge, collapsed to a strip with a badge and a status dot. It opens as a column, an overlay or a full-screen sheet depending on width, with `v-model:open` and `keepMounted`.
  - `VActionMenu`, a keyboard-navigable action menu; `VLightbox`, a full-size image or video preview that stacks through the modal registry and traps focus; `VBulkActionBar`, a floating bar for a table selection that stacks above a fullscreen table; `VUnsavedChangesModal`, a controlled "discard changes?" dialog.
  - `VFileCard` and `VFileTypeIcon`, in a new `media` category: a file or media tile with a preview, overlay actions, selection and a menu.
  - `VFilterPopover`, `VBulkInput` + `VBulkInputEditor` with their list parsing helpers, and `VCopyButton`.
  - Tokens `--ui-media-scrim` and `--ui-media-foreground`: controls over a photo or video, the same in both themes.
  - `required` on `VInput`, `VSelect` and `VDatepicker`: an asterisk in the label and `aria-required`. A `required` rule on `validation` implies it (`isFieldRequired`).
  - `attachedEnd` on `VInput`, `wrap` on `VSegmentedControl`, `tone` on `VAvatar`, `#actions` and `#title` on `VAccordion`, `#subheader` on `VDrawer`, `description` on `VModal` (wired to `aria-describedby`).
  - `VTab`: route mode (`to` on every tab), a `count` pill per tab, `reset`, `actionsTargetId`, and an exposed `activeTabId` that always names a valid tab and is passed to `tabs-right`.

### Changed

- **BREAKING (behaviour) — `VTab` keyboard model is manual activation**: arrow keys, Home and End only move focus; Enter or Space selects. Tab and panel ids are namespaced per instance (no more bare `tab-<id>`, which collided with the hash). The loading skeleton shows only while there are no tabs; with tabs, a loader fills an empty panel.
- **`VDatepicker`**: the menu teleports to `body`, so a modal body no longer clips it (its `--dp-*` variables are scoped to the menu); the floating label moves by transform only.
- **`VFloating`** clamps teleported content horizontally 8px inside the viewport. **`VTooltip`** positions by its measured width; `MIN_TOOLTIP_WIDTH` is gone.
- **`VSwitch`** is fully controlled: when the parent refuses a change, the box stays on the model value.
- **`VSelect`**: a disabled option keeps the list's surface instead of vue-multiselect's light-grey fill.
- **`NavigationGuardModal`** renders through `VUnsavedChangesModal` and stacks through the modal registry instead of a fixed `z-index: 50`. Its API is unchanged.

- **The palette is so-platform's**: sky for the accent, slate for every neutral, and green, amber, red and cyan for the statuses, in both themes. No token was added, renamed or removed; every colour token has a new value. Where so-platform's own pair fails WCAG, the value moves one step: the light accent is sky-700, the light statuses and warning are their 700 step, muted text sits at the lightest slate that reaches 4.5:1, and the field border is slate-300 / slate-600, a quiet edge kept below 3:1 on purpose. The segmented control's pill is now a primary tint with an inset primary line. In the dark theme every `*-foreground` is now dark (slate-900) on the light fills, and `-hover` is the lighter 300 step. The fallbacks in `tokens.css` are the light theme's values, so a consumer without the theme renders the same palette.
- **BREAKING — `VTag` defaults to the `neutral` tone** (was `primary`), and `VInfoNotice` to `info` (was `primary`): the accent is opt-in through `color="primary"` / `tone="primary"`.
- **A raised field label takes the accent only while the field has focus** (`VInput`, `VSelect`, `VDatepicker`); with a value and no focus it is secondary text.
- **`VCard` `radius="sm"`** is 4px (`--ui-radius-xs`), the scale's smallest step; it was a 2px literal.
- **BREAKING — `VIcon` defaults to 16px** (was 24), the size that sits on a line of base text, and centres on the line it sits in (`vertical-align: middle`). Pass `size` where 24 was meant; every icon inside the library already sets its own size.
- **`VTable` cells set tabular figures**, so a numeric column lines up digit for digit.
- **The accent has three roles**: the primary action, a current or selected state, and focus. 55 other uses turned neutral: hover tints (table rows, the sort control, drop zones, datepicker days, menu items), decorative icons (card, accordion, title block, drag-and-drop, file items), the empty-state title, select group headings and the column picker's text buttons. `VInfoNotice` defaults to the `info` tone.
- **`VTable` pinned columns keep a quieter accent**: a 1px edge at 55% (was 2px at 70%), rising to 85% on row hover, and a 3% tint. Row hover tints the surface instead of the accent, and its edge bar is neutral.
- **BREAKING (tokens) — two elevations**: `--ui-shadow-sm` for resting cards and `--ui-shadow-lg` for anything that floats.
  - Removed: `--ui-shadow-xs` (controls now carry none; their border holds the edge), `--ui-shadow-md` (`-sm` on cards, the toolbar, the accordion, the switch thumb; `-lg` on the datepicker menu and a dragged column row), `--ui-shadow-xl` (`-lg` on modal, drawer, toaster and guard modal) and `--ui-shadow-inner` (a well is drawn by its fill). The Tailwind `shadow` and `inset-shadow` namespaces are reset to `sm` and `lg`.
  - Hover changes the surface, not the elevation: an interactive `VCard` no longer lifts, a toast no longer rises, and the drop zone, the fullscreen toggle and the pagination buttons tint their surface instead of raising a shadow. The active pagination button lost its glow.
  - `VTag` `xs` keeps its smaller box by dropping its vertical padding, now that it shares the `xs` type step with `sm`.
- **`VSegmentedControl` wears the field's chrome**: `--ui-input-bg`, `--ui-input-border` and the field's (no) shadow, so in a toolbar row it matches search, select and datepicker. The selected pill is `--ui-surface-active`, without a shadow.
- **BREAKING (tokens) — the type scale is four working sizes and one for figures**: `xs` 11, `base` 13, `lg` 15, `xl` 20 and `display` 28px.
  - Removed: `--ui-text-2xs` (use `-xs`), `--ui-text-sm` (`-xs` for meta, `-base` for running text), `--ui-text-2xl` (`-xl`), `--ui-text-3xl` (`-display`), and their `--ui-leading-*`.
  - `--ui-text-xl` is 20px (was 18) and `--ui-text-display` is new, for `VStat` only. `VStat` `md` sits on `xl`, `lg` on `display`. `VSkeleton` keeps its size names; `sm`, `2xl` and `3xl` draw `xs`, `xl` and `display`.
  - The Tailwind theme resets the `text` namespace: `text-2xs`, `text-sm`, `text-2xl` and `text-3xl` no longer produce a utility (they used to fall back to Tailwind's 14px and up). `text-display` is new.
  - `--ui-tracking-tight` (-0.01em) and `--ui-tracking-caps` (0.04em) replace eight literal letter-spacings.
- **Copy**: `VComposer`'s failure line reads "Couldn’t send. Your text is kept."; `VListEditor`'s hint lists separators in words, without middle dots.
- **Radii are on one scale.** 50 literal radii moved onto `--ui-radius-*` (between steps rounded down: 5px → 4, 7px → 6, 9–10px → 8), and nested corners are `calc(<outer> - <padding>)` over tokens. The conventions spec fails on a new literal radius; 1–2px marks are allow-listed by file.
- **Spacing is on one scale.** Every gap, padding and margin in the library takes a `--ui-space-*` token. 190 literal values moved onto it; values between steps rounded down, the library is moving denser (10px → 8, 14px → 12, 20px → 16, so modal, drawer and guard-modal padding is 16px). `--ui-space-3xl` (32px) and `--ui-space-4xl` (40px) are new. The conventions spec fails on a new literal.
- **`VTag`** now uses a single geometry:
  - Sizes sit on the type scale: `xs` 10, `sm` 11, `md` 12 and `lg` 13px, down one step from before. Height is the line box plus a spacing token. Every variant has the same box.
  - Soft, outline and ghost read the tone's `-hover` on a `-subtle` fill. `-foreground` is used on solid fills only.
  - Weight is medium, with tabular digits.
  - **Class names changed.** `vtag--soft-primary` is now `vtag--soft vtag--tone-primary`. The root carries `data-tone` and `data-variant`. The `customColor` property is now `--v-tag-custom`, not `--_tag-color`. CSS that targeted the old classes needs updating.
  - The status name is `danger`. `error` and `gray` still work, as aliases of `danger` and `neutral`.
- **BREAKING (behaviour) — `VTable`'s `#empty-state` replaces the default empty copy** instead of being appended under it. When the slot's content renders nothing (a falsy `v-if`), the default icon, title and description show. Standalone `TableEmptyState` treats its default slot the same way. The `.v-table-empty-state-slot` wrapper is gone; it rendered, with its top margin, on every empty table. **Migration:** a slot that added a call to action under the default copy now has to carry the copy too.
- **`VTable`**:
  - A first load with no rows draws twelve skeleton rows at the row height instead of a spinner. A refetch over rows already shown keeps the dimmed overlay.
  - The scroll container carries `aria-busy`.
  - The table rests at card elevation: the wrapper takes `--ui-shadow-sm` (was `--ui-shadow-lg`), as a resting card should. Menus, column dialogs and the export dropdown keep `-lg`.
  - The scrollbar thumb stays visible while the pointer is on it or drags it, on an idle table too (Safari). The scroll listener is passive.
  - The toolbar search column stops at 280px (was 400px), so a `toolbar-filters` slot sits right beside it. In a toolbar 500px wide or narrower the search still takes the full row.
  - `rowHeight` sizes body rows only. The header and the checkbox column stay at the default row's size (36px and 40px) whatever `rowHeight` is; they used to follow it. The total row still follows `rowHeight`. At the default row nothing moves.
  - Moving from so-platform core: there is no `modern` prop on `VTable`, `DeltaValue` or `TablePeriodSelect`, and no `provideCoreDefaults`; this table has one look, core's modern one. Delete `:modern`, and import `tableHeight` / `TABLE_FULLSCREEN_MODAL_ID` from `@muzakit/ui`.
- **`DeltaIndicator` / `DeltaValue`** roll their figures through `VCount` and use tabular digits.
- **`VProgressBar`** is now a bare bar, in line with `VStat` and `VSkeleton`:
  - **It draws no card.** The border, shadow, surface and 200px minimum width are gone. Wrap it in `VCard` where the card was wanted.
  - The track is fully rounded on `--ui-surface-sunken`, with a solid fill. The flowing gradient and the looping shine are gone, so nothing moves while the value is still.
  - A change of value eases the fill to its new width, and the figure rolls through `VCount` in tabular digits. Both are instant under reduced motion.
  - The label and figure use the `sm` type step; the label is secondary text. At 100% the figure and fill turn success-green, with a plain check instead of `check-circle`.
  - Track heights are spacing tokens, at the same 4, 6 and 8px. The progressbar takes `step` as its accessible name.
  - The props are unchanged.
- **`VTable` pagination**:
  - `PaginationConfig.page` and `pageSize` are optional. An owner elsewhere (`v-model:page`, `useTablePage()`, `v-model:page-size`) outranks both.
  - The size changer shows whenever `pageSizeOptions` is passed. It was hidden unless `showSizeChanger: true` was also set. An explicit `showSizeChanger: false` still hides it.
- **`VTable` column picker**:
  - In "group by type" mode, types follow the registry's sixteen-step order instead of a five-type list; for example, `decimal` now sits right after `number`.
  - Types keep their registry labels, so `url` reads "URL".
- **BREAKING (types only) — table row types no longer use `any`**:
  - `Column` and `CellContext` default to `Record<string, unknown>` instead of `any`. An untyped column's callbacks see `unknown` fields, which have to be narrowed.
  - `ExpandableRow`'s index signature is `unknown`, so an undeclared field reads as `unknown`. **Migration:** declare the fields you read, with `interface OrderRow extends ExpandableRow { status: string }`, and type the column list with it: `Column<OrderRow>[]`. Rows then arrive typed in `cell-*` slots, column callbacks and `row-click`, with no cast.
  - A `Column<Product>` still fits wherever a plain `Column` is expected.
  - The unexported legacy `TableHeader` / `TableRow` types are removed.
  - Runtime behaviour is unchanged.
- **`VDatepicker` runs on `@vuepic/vue-datepicker` 14** (was 12.1). `vue-multiselect` is pinned to `^3.5.0`, already the installed version.
  - The library renamed every class from `dp__x_y` to `dp--x-y`. All overrides are moved over, so the picker keeps the design-system colours instead of falling back to the stock blue theme.
  - The menu and calendar classes now go through the library's `ui` prop. The old `*-class-name` props no longer exist, and passed as attributes they fell on the root, so the menu's elevation and radius never applied. They do now.
  - The hover tint on a date applies only on hover. It used to paint every selectable date.
  - From the library: Shift+Tab no longer force-closes the menu unless `config.tabOutClosesMenu` is set, and the week start is now locale-based. `VDatepicker` still pins Sunday.
- **Icons are lucide only, and the library's own are bundled.**
  - The 32 mdi icons are replaced with lucide equivalents: pagination and row-expand chevrons, `VTab`'s overflow, `VSelect`'s caret, and the `DragNDrop` file-type, upload and status icons. Some glyphs look different: the PDF, Word, Excel and PowerPoint icons are now generic `file-text`, `file-type`, `file-spreadsheet` and `file-chart-column`, since lucide has no brand icons.
  - On `vite build`, the 73 icons the components draw (about 3 KB gzipped) are embedded by a new Vite plugin, `muzakitIcons()` from `@muzakit/ui/vite`. It scans the library's sources at build time, so there is nothing to generate or run by hand. `VIcon` registers the set on first render.
  - A built app no longer fetches these icons from the public Iconify API: they work offline and under a strict CSP, and appear as soon as the component mounts. On `vite dev` the plugin embeds nothing, so dev-server startup is unchanged and icons load from the API as before.
  - The library's own `dist` is built with the plugin, so consumers of the built package get the icons without it. **An app that compiles the library from source must add `muzakitIcons()` to its Vite plugins**; without it the build fails on `virtual:muzakit-icons`.
  - Icons an app passes by name are unchanged: they load from the API unless the app registers them.
- **Importing the library no longer touches the page.** `@muzakit/utils`' `useTheme` used to run on import, because the library pulls in `@muzakit/utils` for its formatters. Any app importing `@muzakit/ui` had its `<html data-theme>` overwritten and `muzakit-theme` written to its localStorage, and server-side rendering crashed on `document`. The theme is now set up on the first `useTheme()` call. **An app that relies on the theme must call `useTheme()` once at its root** (the dashboard does so in `App.vue`). `tests/unit/imports.spec.ts` guards against page access on import.
- **The table's IndexedDB storage is built in.** `keyv-browser` and its `idb-keyval` dependency are gone, replaced by a native adapter of about 40 lines. Its layout is the same (a database per namespace, a `keyv` store, the table key as the record key), so saved column layouts still load. It opens the database on first use, and a failed open is retried instead of cached. `StorageAdapter`, `createStorageAdapter` and `tableStorage` are unchanged.
- **`VButton` no longer imports vue-router.** It takes `RouterLink` from the app, which `app.use(router)` registers. In an app without a router, `to` renders a plain `<a>`: a string path becomes its `href`, a route object cannot be resolved, and a disabled link drops its `href`. With a router, nothing changes.
- **`TablePeriodSelect`**: `widthClass` defaults to `""`, not the Tailwind class `w-40`. The library's own templates carry no utility classes. The wrapper is still 10rem wide, so nothing moves. Pass a class only for your app's own sizing.
- **Raw colours replaced with tokens**: `white` on primary fills is now `--ui-primary-foreground`, in the same colour. The switch thumb uses that token too. The modal and drawer glass edge is foreground at 10% instead of `white` at 30%, so it shows in light mode and no longer glares in dark.

### Fixed

- `VTable` select-all cascades in dependent mode (`selectionMode: "dependent"`, `selectChildren`). With parents collapsed, the header checkbox selects and clears each parent's descendants too, as the parent's own checkbox does; it used to take only the parents. With `selectOnlyVisible`, only the rows on screen are taken.
- `VTable` no longer shows "No data to display" while its first load is still running.
- `VTable` with `highlight` on no longer renders at 38% opacity before anything is pinned. Rows and columns dim only while a row or a column is pinned.
- `VTable`, sorting and paging:
  - Clearing a front sort shows the current data again. It used to restore a snapshot of the first load, so a refetch, a page change or an edit made before the sort was lost.
  - Refresh and reset-sort ask for page 1. They asked for `pagination.page`, so a table that did not own its page refetched the page it was leaving.
  - A row or column pin clears on refresh, reset-sort, a server sort and a page change. Each of those replaces the rows the pin pointed at.
- `VTable`, wiring:
  - A `class`, `style` or data attribute set on `<VTable>` lands on the wrapper. It was dropped, because the root is a fragment.
  - The column picker shows without `columnSetup`. Its toolbar slot was gated on `columnSetup` alone.
  - In the column picker's "group by type" mode, two unknown types no longer interleave into repeated headers under their raw keys.
- `VTable`, drawing:
  - Table content is clipped to the card's rounded corners. The header gradient, the loading overlay and the empty state used to run past the top curve.
  - The hover and selected accent bar no longer overrides the tree indent.
  - Mid-resize, hovered cells keep a column's `cellStyle` background. It used to be forced to `none`.
  - A leaf header spanning both rows of a grouped header fills them, instead of leaving a hole.
  - The corner over a hidden header checkbox is opaque and sticky; rows no longer scroll through it.
  - The sort control shows a focus ring.
- `VTable` skips a virtual row whose index has run past the data, instead of reading an undefined row.
- `DeltaValue` groups thousands in an unformatted delta (`12,345`), as every other branch already did.
- `VTab`'s arrow keys no longer throw when every tab is disabled.
- `VFloating` removes its document `keydown` listener on every close path and on unmount. Closing through the trigger or unmounting while open used to leave it attached.

### Accessibility

Found by a full pass of the new reviewer (`.claude/hooks/review.sh`, `REVIEW_MODE=all`):

- **`VModal`, `VDrawer`**: `role="dialog"`, `aria-modal`, named by the title. Focus moves into the dialog on open, Tab stays inside, and focus returns to the trigger on close. Escape works without a click first; before, the key never reached the dialog. `NavigationGuardModal` now also returns focus. The shared `useDialogFocus` composable does this.
- **Click-only elements now work from the keyboard**. Each takes Enter/Space and has a focus ring:
  - a `clickable` `VCard` is `role="button"`;
  - `VChip` is a toggle button with `aria-pressed` when bound to a model, or a button when it has a click listener;
  - in the column picker, groups expand from a real button with `aria-expanded`, and columns are checkboxes;
  - "show all" in column setup is a tri-state checkbox;
  - a header label with `onHeaderClick` is a button.
- **Icon-only buttons are named**: `VTab`'s overflow button ("3 more tabs"), `VChip` close, file and list remove buttons, the table's refresh, row-expand, additional-headers and both column popover triggers. Disclosure buttons report `aria-expanded`.
- **Keyboard focus**:
  - `VSwitch` draws a focus ring on its track; its input is visually hidden, so focus was invisible.
  - `VTooltip` opens at once on keyboard focus (`:focus-visible`), including focus on the button inside its wrapper (`focusin`). A click moves focus too but opens nothing, and a hover followed by focus leaves only one pending reveal. The hover delay applies to the pointer only.
- **Decorative graphics are hidden** (`aria-hidden="true"`): the six icons in column setup, and the canvas of `VAnimatedBackground`.
- **Labels**:
  - `VSelect`'s floating label names its combobox.
  - `VCheckbox` keeps its label association when disabled.
  - The column picker's search input is labelled.

### Motion

- **Motion tokens**: `--ui-duration-instant` (80ms), `-fast` (150ms) and `-overlay` (200ms), and `--ui-ease-out` / `--ui-ease-in-out`. Every transition and finite animation in the library uses them; the conventions spec fails on a literal duration or curve.
  - Table cells and headers answer hover in 80ms (they took 300ms, so the tint trailed a sweeping cursor).
  - Modal, drawer and guard modal enter at 200ms and leave at 150ms; a toast slides in at 200ms. The drawer's 300ms is gone. The sidebar collapses at 150ms (was 300ms).
  - Unpinning the last row or column in a highlighted `VTable` fades back to full opacity instead of snapping.
  - No overshoot: `VThemeSwitcher`'s icon bounce and the toast's slide-in overshoot are gone.
  - `VCollapse` defaults to 150ms (was 200).
- No `transition: all` remains. Every transition names its properties.
- Exits use ease-out instead of ease-in (tooltip, guard modal, mobile sidebar backdrop).
- Modals and drawers leave faster than they enter. Drawers and the mobile sidebar use the drawer curve.
- `prefers-reduced-motion` is honoured across the library:
  - modals, drawers, toasts, the mobile sidebar and table row expansion keep their fade and drop their movement;
  - press scales, hover lifts, enter/leave slides, chevron rotations and the switch thumb change instantly;
  - colour and opacity still ease;
  - spinners keep turning, since their motion is the message.
- Hover styles sit behind `@media (hover: hover) and (pointer: fine)`: 98 rules across the components and the table. A tap on a touch screen no longer leaves a button, row, chip or menu item stuck in its hover colour.
- Hover affordance only where a click does something:
  - only an interactive `VCard` reacts, lifting 2px instead of `scale(1.02)` on every elevated card;
  - a display-only `VChip` no longer darkens under the pointer.

### Look

Every component's type now comes from the type and weight scales. Nothing under `libs/ui/src` sets a literal font size or weight, and a convention test keeps it that way. Visible differences:

- **Headings**:
  - card title 18 → 15px;
  - card subtitle 14 → 12px, 2px under the title;
  - modal and drawer titles 20 → 18px.
- **14px text is now 13px** (`base`): card descriptions, toasts, the progress bar, deltas, the navigation guard modal and the list editor's tags.
- **The column picker and column setup** lose their 9.5–12.5px sizes to the 10, 11 and 12px steps.
- **Weights**:
  - 700 is now 600 wherever it was used: the sidebar header and mobile header, the column picker and column setup labels, and the table's bold weight;
  - 400 is now 450: the select's dropdown text and the table's regular weight, which means table body text;
  - 550 is now 500: avatar initials.
