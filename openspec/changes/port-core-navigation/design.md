# Design

## Context

The sources are so-platform `libs/core/src/components/navigation-sidebar`, which is read-only, and
its tests `libs/core/tests/unit/navigation-sidebar/**`. Everything core's sidebar gained since
2026-10-09 falls into three groups:

| Commit | What | Kind | Here |
|---|---|---|---|
| 5cc3140ba, 9cdea8865, 371505a86, 5cb5e5f35 | `VWorkspaceContext` + `types/workspaceContext.ts` | behaviour + new element | ported |
| e7d35710d, 57f06ba19 | `matchNested`, `activeOn` in `useNavigation` + `SidebarNavItem` | behaviour | ported |
| 9ed6b09e4 | brand name back to an 18px two-tone gradient, initial tile removed | look | **not ported**, Open Question 1 |
| 43027acd7, a08fd3dc7, 994939054, ede5195d8 | token-plane, elevation and accent refactors in the sidebar SCSS | look | not ported |

`git diff` of the rest of the folder confirms that muzakit already matches core in behaviour. That
covers `createSidebar`, `useSidebarState`, `useNavItemTo`, `buildMenuTree`, `routeMeta`, the
injection keys and the mobile components. muzakit's `buildMenuTree` is even a step ahead: it uses
`??=` where core uses `!`.

Two parts already exist in muzakit and shape this design:

- **The slot.** `NavigationSidebar` already has `#subtitle-block` (030b34e). Its desktop wrapper is
  `.sidebar-context` (`_sidebar-context.scss`), which supplies the nav's side padding and centres
  the slot in the rail. Its mobile wrapper is `.sidebar-mobile-context`. core's component pads
  itself at `≥1024px` because core's slot has no wrapper. muzakit's component does not pad itself.
- **The look.** `apps/muzakit-dashboard/src/widgets/workspace-context/WorkspaceContext.vue` is the
  app-level original that core's component grew out of. Its SCSS is already written in `--ui-*`
  tokens (tonal trigger, tile tones, menu rows). It is muzakit's current look, and the library
  component takes its visuals from here, not from core's CSS.

Repo skills: `emil-design-eng` covers the menu's motion and states and the browser check. `vtable`
and `use-api` do not apply.

## Goals / Non-Goals

**Goals:**
- Port core's `VWorkspaceContext` API and behaviour 1:1. core's 30+ spec cases are the acceptance
  test.
- Keep the dashboard's look pixel-identical after the swap, apart from the square-corner fix.
- Make `matchNested` and `activeOn` purely additive. The existing `useNavigation.spec.ts` must pass
  untouched.

**Non-Goals:**
- `SidebarRouteMeta` (route-meta-built menus) does not gain `matchNested` or `activeOn`. core does
  not have them there either.
- `NavigationSidebar` gains no slot or prop. The mobile drawer stays as it is.
- No rewrite of legacy `function` declarations in `useNavigation.ts`. Only the new code follows the
  arrow-function rule.

## Decisions

### 1. One library component plus a thin dashboard wrapper, not a merge into an existing component

There is no name clash. muzakit's library has no workspace menu. The dashboard's is app code.

**[ADVOCATE]** A library `VWorkspaceContext` with core's exact API is what so-platform's apps will
import after the move. Keeping core's name means insights and pim switch only their import path.
The dashboard widget keeps what is app-specific: the store, the router and the `RouteNames`
profile route. It drops the 400 lines of markup and SCSS that it would otherwise duplicate.

**[SKEPTIC]**
- The library component carries props the dashboard never uses: `sections`, `canAccess` and
  `headClickable`.
- A store-free component needs an event for every action, so the wrapper has to wire five handlers.

**[VERDICT]** Library component under core's name, with the dashboard as a wrapper. The unused
props are the so-platform contract. Five emits are the cost of keeping stores out of `libs/ui`.

### 2. Decomposition and file layout

`navigation-sidebar/components/` already groups mobile parts under `mobile/`. The workspace menu
gets its own group:

```
navigation-sidebar/
  components/workspace-context/
    VWorkspaceContext.vue        ← orchestrator: VFloating, props → resolver, emits, run(close, action)
    WorkspaceContextTrigger.vue  ← tile, label + user line, avatar, chevron; expanded / collapsed
    WorkspaceContextMenu.vue     ← head, groups, user row, log-out, #menu-footer
    WorkspaceContextTile.vue     ← initials tile, sm / md / lg, tone by index
  composables/useWorkspaceContext.ts  ← groups + head resolution, permission filter (pure)
  types/workspaceContext.ts           ← public types (core's file) + Use…Return
  constants.ts                        ← WORKSPACE_TILE_TONES
styles/components/navigation-sidebar/
  vworkspacecontext.scss             ← trigger, menu, tile (BEM .v-workspace-context__*)
  vworkspacecontext-floating.scss    ← teleported: transparent content wrapper
```

The resolver is the bulk of core's script: format normalisation, permission filtering, tile
indices, head fallback through `primary`. It is a composable so that it can be unit-tested without
mounting, and so that both the trigger and the menu read one `head`. The dev-only warnings stay in
the orchestrator as a `watch`. They are a side effect on change, which vue-syntax Rule 10a allows,
and `import.meta.env.DEV` is already used in `libs/ui` (`useLinkedTables`).

`initials(label)` becomes `formatInitials` in `@muzakit/utils` (`format/formatters.ts`), following
the brief's rule for formatting helpers. It is deliberately not `VAvatar`'s rule. A one-word label
gives one letter ("Personal" → `P`), where `VAvatar` gives two. core's tests pin the one-letter
behaviour.

### 3. Visuals: the dashboard widget, made library-legal

The SCSS is ported from the dashboard widget, not from core. Its literals are moved onto tokens,
as `ui-component-migration.md` requires:
- `font-weight` 450/500/600/700 → `--ui-weight-*`. The tile's 700 becomes `strong`, because the
  scale has no 700.
- transitions of 120ms and 150ms → `--ui-duration-instant` and `--ui-duration-fast`; the chevron's
  200ms cubic → `--ui-duration-fast` with `--ui-ease-out`.
- `letter-spacing` 0.06em on the uppercase heading → `--ui-tracking-caps`, and the tile's 0.02em →
  none.
- `16rem` menu width and the tile sizes stay as sizes. They are not spacing or radius, so the
  conventions guard allows them.

core's `modern` avatar (`custom-size` 24 and 32) maps to `VAvatar size="sm"` and `size="md"`, as in
the widget today.

### 4. Tile tones are an identity palette

The tiles cycle through primary, success and warning by index. That is identity colour, the same
kind as the avatar palette, which `ui-component-migration.md` § Accent roles already exempts. The
exemption list gains "the workspace tile palette", and `vworkspacecontext.scss` joins the list of
files that read `--ui-primary`.

### 5. Square corners behind the menu (core 5cb5e5f35)

muzakit's `VFloating` paints `--ui-surface-overlay` on `.v-floating-content` even when unstyled, so
core's bug exists in the dashboard today.

**[ADVOCATE]** Make `VFloating`'s unstyled wrapper transparent. One rule fixes every consumer.

**[SKEPTIC]** `VTable`'s column picker and column setup are both `unstyled` with
`content-class="v-table-popover"`. If either relies on the wrapper's fill, it goes see-through,
and the change becomes a table regression inside a sidebar port.

**[VERDICT]** Keep the fix local, the way `VSelect` does it. `content-class="v-workspace-context-floating"`
plus `vworkspacecontext-floating.scss` in an unscoped block marked `teleported:` (testing.md
allows exactly this). The global `VFloating` fix is a separate follow-up.

### 6. Collapsed rail timing uses the sidebar's own transition

core delays the text fade-in by 300ms, which is core's sidebar width duration. muzakit's sidebar
widens in `--ui-duration-fast` (`--sidebar-transition`, `_sidebar-container.scss`). The trigger's
text, avatar and chevron leave instantly and enter with `transition-delay` equal to that duration.
That is the same behaviour expressed in muzakit's timing, and it respects `prefers-reduced-motion`.

### 7. `matchNested` / `activeOn` in `useNavigation`

`buildRouteLookup` copies both flags onto each `RouteEntry`. The route watcher's source adds
`route.matched.map(r => r.name)`. After the exact-match loop, two `??=` fallbacks run in core's
order: first nested (the entry's `routeName` is in the matched names), then `activeOn` (any listed
name is in the matched names). Precedence is the spec's (`ui-sidebar-navigation`). It is a watcher
already, and the new code only extends its source, so Rule 10a is not touched.

## Risks / Trade-offs

- [The dashboard's look drifts during the swap] → task 4.2 compares the trigger and the open menu
  against screenshots taken before the swap, in both themes, expanded and collapsed.
- [Teleported content loses scoped styles] → the menu is slot content, so it carries the
  component's scope id through `VFloating`'s teleport. Only the wrapper, which `VFloating` itself
  renders, needs the unscoped partial. A unit spec checks the `content-class`, and the browser
  check confirms the corners.
- [A `matchNested` item at the root lights up for the whole app] → this is intended and opt-in.
  The JSDoc on the type says so.
- [core's `single-list` HTML snapshot cannot port as is] → the markup is muzakit's BEM. The
  snapshot is re-recorded from muzakit's component. It pins muzakit's single-list markup from now
  on, not core's.

## Migration Plan

This is additive. The dashboard wrapper swap is its own commit, so it can be reverted on its own.
Nothing outside the workspace consumes the new API yet.

## Open Questions

1. **Gradient brand name (core 9ed6b09e4).** core's owner brought back the 18px two-tone gradient
   name and removed the initial tile. muzakit has the 13px name with an initial tile, and the brand
   mark is an allowed accent use. This is a look change. By the binding rule muzakit wins, so it is
   not ported. If the owner wants it, it is a one-file follow-up. 18px is not a type step, so it
   would be `--ui-text-xl` (20px) or `-lg` (15px), with a `color-mix` gradient over
   `--ui-foreground` and `--ui-primary`.
2. **Tonal primary trigger.** The trigger's resting fill is a 7% primary tint, kept from the
   dashboard so that nothing visible changes. Strictly, it is none of the three accent roles. The
   default is to keep it and list it under the accent roles as "the workspace trigger". The other
   option is a neutral `--ui-surface-hover` trigger. That is a one-rule change in
   `vworkspacecontext.scss`, and the task list stays the same.

## Resolved (owner, 2026-11-27)

1. Gradient brand name: not ported.
2. Tonal trigger: kept, and listed under the accent roles as "the workspace trigger".
