export interface StepperStep {
  id: string
  label: string
  /** One line under the label on a wide box, and under the current step in the compact layout. */
  description?: string
  /** Navigation mode: shows a Skip button on this step and an "optional" note in the meta text. */
  optional?: boolean
  /** Navigation mode: `false` disables Next on this step. Default true. */
  valid?: boolean
  /** Navigation mode: shown right before Next while `valid` is `false`. */
  invalidText?: string
}

/** State of the current step: normal, busy (spinner) or failed (error colour). */
export type StepperStatus = "active" | "loading" | "error";

export type StepperSize = "default" | "inline";

/**
 * The props besides `v-model`. The current step id is `v-model` (`defineModel<string>()`): when it
 * is bound the stepper owns navigation and the model takes precedence over `current`.
 */
export interface StepperProps {
  steps: ReadonlyArray<StepperStep>
  /**
   * The id of the current step when `v-model` is not bound. An unknown id puts every step in the
   * upcoming state.
   */
  current?: string
  /** Default "active". */
  status?: StepperStatus
  /** Replaces the step tag of the current step when `status` is "error". */
  statusText?: string
  /** Accessible name of the step list. Default "Progress". */
  label?: string
  /**
   * Runs before Next moves on (or finishes). A rejection with an `Error` or a string keeps the
   * step and shows that message as the error status text.
   */
  beforeNext?: (step: StepperStep) => Promise<void> | void
  /** Pins the stepper to the top of the scroll container. */
  sticky?: boolean
  /** Default "Continue". */
  nextLabel?: string
  /** Default "Finish". Next's label on the last step. */
  finishLabel?: string
  /** Default "Skip". */
  skipLabel?: string
  /** Accessible name of the Back icon button. Default "Back". */
  backLabel?: string
  /**
   * "default" (the width-driven layouts) or "inline": one row of marks and labels for a page
   * header, with no step tags, descriptions or `#actions` slot, and the error text after the
   * current label.
   */
  size?: StepperSize
  /** Every step is done and none is current; `current` is then ignored. Default false. */
  complete?: boolean
}

/** Events besides `update:modelValue`, which `v-model` carries. */
export interface StepperEmits {
  /** Next was pressed on the last step and `beforeNext`, if any, resolved. */
  finish: []
  /** Skip was pressed on an optional step; the stepper then advances. */
  skip: [step: StepperStep]
}

/** Scope of every navigation slot. `go` is that slot's own default action. */
export interface StepperNavScope {
  go: () => void
  loading: boolean
  disabled: boolean
  isFirst: boolean
  isLast: boolean
  step: StepperStep
  /** 1-based, for display. */
  index: number
  total: number
}

export interface StepperSlots {
  actions?: () => unknown
  meta?: (scope: StepperNavScope) => unknown
  back?: (scope: StepperNavScope) => unknown
  skip?: (scope: StepperNavScope) => unknown
  next?: (scope: StepperNavScope) => unknown
  navigation?: (scope: StepperNavScope) => unknown
}
