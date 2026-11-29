## Context

The sidebar builds groups from route meta: `menuGroup: "A/B"` nests B under A (as
`mockRoutes.ts` does with `Reports/Quarterly`). The guide's routes are generated from the
category list in `features/component-docs/constants.ts`.

## Decisions

1. **Split Table by what the reader is trying to do**, not by feature flag:
   - Structure: column setup · sort · fixed columns; 2-level expand; 3-level expand
   - Selection: pinned cross · fullscreen · column picker; dependent selection
   - Data: loading · refetch · page size · toolbar slots; linked tables
   - Layout: row height; sized by tableHeight; toolbar search beside filters; custom empty state
2. **The registry gains sub-pages** instead of a second registry: a category may carry `pages`
   (each with id, title, intro and sections); routes for such a category are `menuGroup:
   "Components/Table"` children. Categories without pages are unchanged.
3. **Profile stays outside the sidebar** (`showInMenu: false`) and reads the auth store; no
   editing, no API.

## Risks / Trade-offs

- Removing routes breaks bookmarks to `/reports/*` and `/settings/*`. They were placeholders,
  so they fall through to Not Found rather than gaining redirects.
