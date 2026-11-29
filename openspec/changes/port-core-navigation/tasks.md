# Tasks

Each group below is one block and one commit. The block loop of `.claude/review/PIPELINE.md`
applies: `.claude/hooks/review.sh` runs on each staged block, and with `REVIEW_MODE=feature` once
at handoff. Read `.claude/review/rules.muzakit.md` before group 2.

Sources are read-only in so-platform: `libs/core/src/components/navigation-sidebar/**` and
`libs/core/tests/unit/navigation-sidebar/**`.

## 1. Sidebar route matching — `feat(ui): let a sidebar item stay active on nested and named routes`

- [x] 1.1 Add `matchNested?: boolean` and `activeOn?: string[]` to `SidebarNavItem` in
  `libs/ui/src/components/navigation-sidebar/types/index.ts`. Take core's JSDoc from e7d35710d and
  57f06ba19. Verify: `pnpm --filter @muzakit/ui type-check` passes.
- [x] 1.2 In `composables/useNavigation.ts`:
  - copy both flags onto `RouteEntry`;
  - add `matchedNames` to the watcher's source;
  - add the two `??=` fallbacks in spec order: nested, then `activeOn` (design.md, Decision 7).

  Verify: the existing `tests/unit/navigation-sidebar/useNavigation.spec.ts` passes unchanged.
- [x] 1.3 Add `describe("opt-in matching")` to `useNavigation.spec.ts`, one case per scenario of
  `specs/ui-sidebar-navigation/spec.md`:
  - nested details page;
  - the same item without the flag;
  - an exact match beating a nested one;
  - a sibling page via `activeOn`, with its ancestors on the active path;
  - nested beating `activeOn`;
  - an unknown route clearing the highlight.

  The router fixture needs a child route, which `NAV_ROUTES` in `tests/setup/sidebar.ts` gains.
  Verify: `pnpm --filter @muzakit/ui test:unit -- useNavigation` passes, and each new case fails
  with its fallback commented out.
- [x] 1.4 Add a `libs/ui/CHANGELOG.md` *Added* entry for `matchNested` / `activeOn`. Verify: the
  entry names both fields and says they are opt-in.

## 2. Workspace context resolver — `feat(ui): resolve workspace context groups and head`

- [x] 2.1 Add `formatInitials(label: string): string` to `libs/utils/src/format/formatters.ts`, an
  arrow function. It takes up to two words, the first letter of each, uppercased, and returns `""`
  for a blank label. Export it from the package. Verify: `pnpm build:libs` passes.
- [x] 2.2 Port `types/workspaceContext.ts` from core verbatim, then add
  `UseWorkspaceContextReturn` and the rendered group, entry and head types to the same file
  (composables Rule 1 and Rule 3). Add `WORKSPACE_TILE_TONES` to
  `navigation-sidebar/constants.ts`. Verify: `type-check` passes.
- [x] 2.3 Add `composables/useWorkspaceContext.ts`. It takes `MaybeRefOrGetter` inputs for
  `items`, `sections`, `activeId`, `activeLabel`, `caption`, `switchHeading`, `canAccess` and
  `user`. It returns `groups`, `head`, `activeLabel` and `headInitials` as computeds. The logic is
  core's `groups`, `head` and `headInitials`, with arrow functions and no `!`. Verify: `type-check`
  and `pnpm exec eslint libs` pass.
- [x] 2.4 Add `tests/unit/navigation-sidebar/useWorkspaceContext.spec.ts`, using `withScope()`.
  Port core's resolver cases from `VWorkspaceContext.spec.ts`:
  - sectioned order;
  - single-entry section and empty-section drop;
  - permissions: grant, deny section, deny entry, and no check;
  - menu-wide, section-level and `null` active ids;
  - head: matched caption, fallback caption, primary and first section, and the label override;
  - tile index parity between head and row;
  - initials: user fallback, `displayName`, and `?`;
  - a single list with fewer than two items.

  Verify: `test:unit -- useWorkspaceContext` passes, and the permission cases fail when
  `isGranted` returns `true`.

## 3. `VWorkspaceContext` — `feat(ui): add VWorkspaceContext`

- [x] 3.1 Create `components/workspace-context/` with these files (design.md, Decision 2):
  - `WorkspaceContextTile.vue`;
  - `WorkspaceContextTrigger.vue`;
  - `WorkspaceContextMenu.vue`;
  - `VWorkspaceContext.vue`.

  Props, emits and the `menu-footer` slot are core's, destructured with Vue 3.5 inline defaults,
  `ReadonlyArray` for array props, and no `modern` prop. Run `run(close, action)` before every
  emit. Keep the dev-only warning `watch` in the orchestrator. Pass the collapsed-rail transition
  with the sidebar's duration (Decision 6). Verify: `type-check` passes, and no template carries a
  Tailwind class.
- [x] 3.2 Add `styles/components/navigation-sidebar/vworkspacecontext.scss`, BEM
  `.v-workspace-context__*`. Port it from the dashboard widget's SCSS, with every literal weight,
  duration and tracking moved to tokens (Decision 3). Keep the hover rules inside
  `@media (hover: hover) and (pointer: fine)` and honour `prefers-reduced-motion`. Each component
  carries one `<style lang="scss" scoped>` with one `@use`. Verify: `pnpm exec eslint libs` passes,
  and `grep -nE "#[0-9a-f]{3,8}|rgb\(|oklch\(" vworkspacecontext.scss` finds nothing.
- [x] 3.3 Add `vworkspacecontext-floating.scss`, which makes `.v-floating-content.v-workspace-context-floating`
  transparent. Its header comment says `teleported:`, after the `vselect-floating.scss` pattern.
  Load it from an unscoped block in `VWorkspaceContext.vue`, and pass
  `content-class="v-workspace-context-floating"`. Verify: the 3.5 spec asserts the class on the
  teleported wrapper.
- [x] 3.4 Export `VWorkspaceContext` and the six public types from `navigation-sidebar/index.ts`
  and `src/index.ts`. Add it to `global-components.d.ts`. In `ui-component-migration.md` § Accent
  roles, add the workspace tile palette to the exemptions and `vworkspacecontext` to the file list
  (Decision 4, and Open Question 2's default). Verify: `pnpm --filter @muzakit/ui type-check` and
  `pnpm --filter @muzakit/dashboard exec vue-tsc --noEmit` pass.
- [x] 3.5 Add `tests/unit/navigation-sidebar/VWorkspaceContext.spec.ts`. Port core's mounted cases:
  - trigger: label, user line, `displayName`, `activeLabel`, collapsed title, `aria-expanded`;
  - menu: caption, a switcher that is marked and disabled, a single item hidden, everything
    disabled while switching, the `menu-footer` slot;
  - events: `switch`, `select` with the section and entry, `profile`, `logout`, close-before-emit,
    and `head-click` only when clickable;
  - variants: a switch entry disabled, a link entry clickable and current;
  - dev warnings.

  Re-record the single-list HTML snapshot from muzakit's markup. Remember the trap with
  `matchMedia` and transitions (testing.md, traps 3 and 9). Verify:
  `test:unit -- VWorkspaceContext` passes, and `test:coverage` stays above its thresholds.
- [x] 3.6 Add `tests/visual/tokens/navigation-sidebar/VWorkspaceContext.tokens.spec.ts`. In both
  themes it checks:
  - the trigger border and fill against `color-mix` over `--ui-primary`;
  - the menu surface `--ui-surface-overlay`, border `--ui-border` and radius `--ui-radius-xl`;
  - the danger row `--ui-danger`;
  - the check `--ui-primary`;
  - the tile tones and the heading weight.

  Verify: `pnpm --filter @muzakit/ui test:tokens` passes, and a contract fails against a
  hardcoded colour.
- [x] 3.7 Add a `CHANGELOG.md` *Added* entry for `VWorkspaceContext`. Verify: it names both
  formats, the permission check and the emits.

## 4. Dashboard adopts it — `feat(dashboard): render the workspace menu with VWorkspaceContext`

- [ ] 4.1 Before editing, screenshot the current widget on `/` in light and dark themes, expanded
  and collapsed, both closed and open. Save the shots to the scratchpad, not the repo.
- [ ] 4.2 Reduce `widgets/workspace-context/WorkspaceContext.vue` to wiring:
  - `items` from `modes`, `active-id` from `activeModeId`, `caption` from `activeMode.description`;
  - `switch-heading="Switch mode"`, `user` mapped from the auth store, `switching`, `collapsed`;
  - `@switch` → `switchMode`, `@profile` → the router, `@logout` → `authStore.logout`.

  Delete its own markup and `<style>`. Verify: compare against the 4.1 shots. Only the menu's
  corners may differ, and they are now clean. `vue-tsc --noEmit` passes.
- [ ] 4.3 Add a `VWorkspaceContext` section to `ComponentsDemoPage.vue`, with a sectioned example
  that has a switch section, a link section with `canAccess`, a clickable head, `placement="top-left"`
  and a toggle for the collapsed state. Verify: every choice in the demo logs its emit.
- [ ] 4.4 Use the dashboard's nav config to show `matchNested` on one item with a nested demo
  route, if one exists. If none exists, the demo's sidebar section states the behaviour and links
  the spec. Verify: on a nested route the parent item stays lit.

## 5. Integration check — `test(ui): verify navigation port in the browser`

- [x] 5.1 Cold build, as in `ui-component-migration.md` § Verify:
  `rm -rf libs/ui/dist libs/utils/dist …`, `pnpm build`, both type-checks and eslint. Verify: the
  grep for `error TS|Cannot apply|Deprecation Warning|Build failed` is empty.
- [ ] 5.2 On `/` and `/components-demo`, at widths of 390, 768, 1024, 1440 and 3840px, in light
  and dark themes, check:
  - the expanded and collapsed rail;
  - the menu opening down and up;
  - the mobile drawer's `#context`;
  - keyboard: Tab to the trigger, Enter opens the menu, focus rings show, Escape closes it;
  - no square corners and no horizontal scroll.

  Verify: screenshots for each width and theme, and nothing clipped at 390px. The menu is 16rem
  wide and fits.
- [ ] 5.3 Run `REVIEW_MODE=feature .claude/hooks/review.sh <<< '{}'`. Verify: no blocking
  findings.

## Workflow follow-up

- The owner answers Open Questions 1 and 2 in design.md. Either answer is a separate follow-up
  commit and does not reshape the groups above.
- After merge: `openspec-sync-specs`, then `openspec-archive-change`.
