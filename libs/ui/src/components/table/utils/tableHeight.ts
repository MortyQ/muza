/**
 * Rendered height of VTable's pagination bar, in px: a `--ui-control-h` (30px)
 * control, `--ui-space-md` (8px) of padding above and below it, and the 1px top
 * border (`_pagination.scss`). VTable's `height` sizes only the scroll area, so
 * the bar sits below it and has to be budgeted for. A browser layout contract
 * fails if the tokens move away from this number.
 */
export const TABLE_PAGINATION_HEIGHT = 47;

/**
 * Rendered height of VTable's toolbar row (title, search, actions) above the
 * scroll area, in px: a `--ui-control-h` (30px) control, `--ui-space-xl` (16px)
 * of padding above and below it, and the 1px bottom border of
 * `.v-table-toolbar-slot`. Pinned by the same browser contract.
 */
export const TABLE_TOOLBAR_HEIGHT = 63;

export interface TableHeightOptions {
  /** Viewport share to fill, in vh. */
  vh?: number
  /** The table renders a pagination bar under its scroll area. */
  pagination?: boolean
  /** The table renders its toolbar row above its scroll area. */
  toolbar?: boolean
}

/**
 * Height for VTable's `height` prop that fills the viewport minus the page
 * chrome above and below the table. `offset` is that chrome, without the
 * table's own toolbar and pagination bar: `toolbar: true` and
 * `pagination: true` add them, so tables with and without either take the same
 * total space on the same kind of page. A negative offset counts as none.
 */
export const tableHeight = (
  offset = 0,
  { vh = 100, pagination = false, toolbar = false }: TableHeightOptions = {},
): string => {
  const total = Math.max(offset, 0)
    + (pagination ? TABLE_PAGINATION_HEIGHT : 0)
    + (toolbar ? TABLE_TOOLBAR_HEIGHT : 0);

  return total > 0 ? `calc(${vh}vh - ${total}px)` : `${vh}vh`;
};
