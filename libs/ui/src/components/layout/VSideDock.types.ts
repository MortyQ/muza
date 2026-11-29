export type SideDockIndicator = "warning" | "error" | "info" | "success";

export interface SideDockWidth {
  /** Smallest open width. Default `300px`. */
  min?: string
  /** Share of the row the open panel takes. Default `22%`. */
  ratio?: string
  /** Largest open width. Default `440px`. */
  max?: string
}

export interface VSideDockProps {
  /** Strip label, panel heading and the panel's region label. */
  title: string
  /** Iconify name of the strip's icon. */
  icon?: string
  /** Count on the strip. 0, null and an empty string hide it; a number above 99 reads "99+". */
  badge?: number | string | null
  /** Status dot on the strip, independent of the badge. */
  indicator?: SideDockIndicator | null
  /** Accessible text for the dot, appended to the strip's name ("Unsaved changes"). */
  indicatorLabel?: string
  /** The open column's width, `clamp(min, ratio, max)` of the row. */
  width?: Readonly<SideDockWidth>
  /** Keep the body mounted while closed, so collapsing never loses what the user typed. */
  keepMounted?: boolean
  /** Accessible name of the close button. Default `Close ${title}`. */
  closeLabel?: string
}
