# Proposal

## Why

so-platform's `libs/core` navigation sidebar has moved on since the 2026-10-09 port from muzakit.
It gained a reusable workspace and account menu (`VWorkspaceContext`) and two opt-in ways for a
nav item to stay lit on routes it does not point at (`matchNested`, `activeOn`). muzakit will
replace `@app/core`, so `@muzakit/ui` needs the same behaviour and API before the move. The
visuals stay muzakit's.

muzakit already has the ancestor of the menu: the dashboard's app-level widget
`apps/muzakit-dashboard/src/widgets/workspace-context/WorkspaceContext.vue`. core's component grew
out of it. This change moves it into the library with core's API, and the dashboard widget becomes
a thin consumer.

## What Changes

- **New `VWorkspaceContext`** in `@muzakit/ui`, under `components/navigation-sidebar/components/`.
  It is a trigger plus a menu for the sidebar's `#subtitle-block` slot. Behaviour and API come from
  core (5cc3140ba, 9cdea8865, 371505a86, 5cb5e5f35):
  - two data formats: a single `items` list with `switchHeading`, or ordered `sections`, each with
    a `switch` or `link` variant;
  - permission gating through the host's `canAccess`. Anything that names a permission is hidden
    when no check is supplied;
  - a menu-wide `activeId` and a section-level `activeId` that can override it, plus head
    resolution through `primary` and `caption`;
  - initials that fall back to the user's name, then to `?`;
  - the `collapsed` rail, `placement`, `switching` and `headClickable`;
  - the emits `switch`, `select`, `profile`, `head-click` and `logout`, and a `menu-footer` slot;
  - dev-only warnings for misuse.
- **New exported types** `WorkspaceContextItem`, `WorkspaceContextUser`,
  `WorkspaceContextPlacement`, `WorkspaceContextSection`, `WorkspaceContextSectionItem` and
  `WorkspaceContextSectionVariant`.
- **`SidebarNavItem` gains `matchNested?: boolean` and `activeOn?: string[]`** (core e7d35710d,
  57f06ba19). Both are opt-in, and an item without them resolves exactly as today.
- **Dashboard**: `WorkspaceContext.vue` keeps its store and router wiring and renders
  `VWorkspaceContext` instead of its own markup and SCSS. A `/components-demo` entry shows both
  formats.
- **Not changed**: core's 9ed6b09e4 gradient brand name is not ported. muzakit keeps its 13px
  name with the initial tile (design.md, Open Questions).

No **BREAKING** change: every addition to `@muzakit/ui`'s public API is new and optional. An entry
goes in `libs/ui/CHANGELOG.md` under *Added*.

## Capabilities

### New Capabilities
- `ui-workspace-context`: the sidebar's workspace and account menu. Covers its data formats,
  permission gating, active-entry and head resolution, collapsed rail, events and accessibility.
- `ui-sidebar-navigation`: how the sidebar decides which nav item is active for the current
  route. Covers exact matching, opt-in nested matching and extra route names.

### Modified Capabilities
None. muzakit has no living specs yet.

## Impact

- **Packages**: `@muzakit/ui` (`libs/ui`), and `@muzakit/dashboard` as a consumer.
- **libs/ui**:
  - new `VWorkspaceContext.vue` and `types/workspaceContext.ts`;
  - new stylesheets `styles/components/navigation-sidebar/vworkspacecontext.scss` and
    `vworkspacecontext-floating.scss` (teleported);
  - `useNavigation.ts`, `types/index.ts` and the two `index.ts` exports change;
  - new unit specs under `tests/unit/navigation-sidebar/` and a token contract under
    `tests/visual/tokens/`.
- **Dashboard**: `widgets/workspace-context/WorkspaceContext.vue` shrinks to wiring, and
  `ComponentsDemoPage.vue` gains a section.
- **No new dependency.** It uses `VAvatar`, `VIcon` and `VFloating`, which are already in the
  library. Lucide only: `chevron-down`, `chevron-right`, `check` and `log-out`.
- **Out of scope**:
  - core's gradient brand (9ed6b09e4);
  - core's token-plane refactors that touched the sidebar SCSS (43027acd7, a08fd3dc7, 994939054,
    ede5195d8). These are visual, and muzakit's palette work already covers them;
  - the `modern` prop and `useCoreDefaults`;
  - any change to `NavigationSidebar`'s slots. `#subtitle-block` already exists (030b34e).
