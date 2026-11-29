export type FilterValue = string | number;

/**
 * One choice of a group. The same shape as `VSegmentedControl`'s `SegmentOption`, declared here so
 * this module stays free of `.vue` imports and a plain `tsc` (the type contracts) can read it.
 */
export interface FilterOption {
  label: string
  value: FilterValue
  icon?: string
  disabled?: boolean
  /** Shown on hover. HTML is allowed, as in VTooltip's `allow-html`. */
  tooltip?: string
}

/** Props of a group slot: the key's current value and a writer for it. */
export interface FilterSlotProps {
  value: FilterValue
  update: (value: FilterValue) => void
}

/** One titled group of choices in a `VFilterPopover`, bound to one key of the filter object. */
export interface FilterPopoverGroup<K extends string = string> {
  /** The key of the bound object this group reads and writes. */
  key: K
  title: string
  options: FilterOption[]
  /** The value that counts as "not filtered". A group at its default is not shown as applied. */
  defaultValue: FilterValue
  /** Put before the option label in the chip and summary ("SBU " → "SBU Star"). */
  chipPrefix?: string
}

/**
 * The keys of `T` whose value is a `string | number`. A group can only name such a key, so a typo
 * or a key that holds an array or an object fails type-check.
 */
export type FilterKey<T extends object> = {
  [K in keyof T & string]-?: T[K] extends string | number ? K : never
}[keyof T & string];
