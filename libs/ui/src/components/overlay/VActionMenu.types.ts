export type ActionMenuVariant
  = | "default" // neutral; hover changes the surface
    | "primary"
    | "positive"
    | "warning"
    | "danger"
    | "ghost"; // muted and not interactive, for informational items

export interface ActionMenuItem {
  /** Also the item's key; the label when omitted. */
  id?: string
  label: string
  /** Iconify name, e.g. "lucide:pencil". */
  icon: string
  variant?: ActionMenuVariant
  onSelect: () => void
}

export type ActionMenuPlacement = "bottom-left" | "bottom-right" | "top-left" | "top-right";
