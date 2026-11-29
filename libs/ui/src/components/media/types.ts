/** What the thumbnail shows: a full image, a video poster with a play glyph, or a file-type icon. */
export type FileCardKind = "image" | "video" | "file";

export type FileCardActionVariant = "default" | "primary" | "warning" | "danger";

/**
 * One action of the card. The same entry can appear in up to three places: a quick icon on the
 * thumbnail's overlay, an item of the footer menu, and a button in the lightbox.
 */
export interface FileCardAction {
  id: string
  /** Also the accessible name and tooltip of its buttons. */
  label: string
  /** Iconify name, e.g. "lucide:download". */
  icon: string
  variant?: FileCardActionVariant
  onSelect: () => void
  /** A quick icon on the thumbnail's overlay. Default false. */
  overlay?: boolean
  /** An item of the footer menu. Default true. */
  menu?: boolean
  /** A button in the lightbox's action column. Default false. */
  lightbox?: boolean
  /** Closes the lightbox before `onSelect` runs, for actions that leave the view (Edit). */
  closesLightbox?: boolean
}

/** The family a file belongs to; each one has its own colour. */
export type FileTypeTone
  = | "document"
    | "spreadsheet"
    | "image"
    | "video"
    | "audio"
    | "archive"
    | "code"
    | "data"
    | "script"
    | "generic";

export interface FileTypeConfig {
  /** A lucide icon name. */
  icon: string
  tone: FileTypeTone
}
