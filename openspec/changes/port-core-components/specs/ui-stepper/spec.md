# Spec Delta

## Purpose

`VStepper` shows where a multi-step process stands: which steps are done, which one is current and in what state, and what comes next. Without `v-model` it only displays progress. With `v-model` bound it also owns navigation: Back, Skip and Next in the stepper line, and done steps that can be revisited (so-platform `origin/dev` f36d43f02).

## ADDED Requirements

### Requirement: Step status follows the current step
Given `steps` (`{ id, label, description?, optional?, valid?, invalidText? }`) and the current step id (`v-model` when bound, otherwise `current`), steps before the current one SHALL be done, the current one current, and later ones upcoming. A bound `v-model` SHALL take precedence over `current`.

#### Scenario: Middle step
- **WHEN** `current` is the second of four steps
- **THEN** step 1 is done, step 2 is current and steps 3–4 are upcoming

#### Scenario: Model wins over current
- **WHEN** `v-model` is `"b"` and `current` is `"c"`
- **THEN** step `b` is current

#### Scenario: Unknown current id
- **WHEN** the current id matches no step
- **THEN** every step is upcoming and a development-only warning is logged once

### Requirement: Current step state
`status` (`active` default, `loading`, `error`) SHALL set the current step's tag: "Now", "In progress" with a spinner, or `statusText` (default "Needs attention") with an error mark. In navigation mode a running `beforeNext` SHALL read as `loading`, and a rejected one as `error` with its message.

#### Scenario: Error status
- **WHEN** `status="error"` and `statusText="Upload failed"`
- **THEN** the current step's tag reads "Upload failed"

### Requirement: Complete state
When `complete` is true every step SHALL be done, no step SHALL be current, and the compact summary SHALL read "All N steps done".

#### Scenario: Finished process
- **WHEN** `complete` is set on a three-step stepper
- **THEN** all three steps are done and none has `aria-current`

### Requirement: Layout follows the stepper's own width
The stepper SHALL adapt to its own container width, not the viewport. Below its narrowest full layout it SHALL show a compact "Step X of N" summary with a segmented bar and the next step's label. In navigation mode, where Back and the buttons share the row, only the current step SHALL keep its visible label below a wider threshold; the other labels stay readable by assistive technology.

#### Scenario: Narrow container
- **WHEN** the stepper sits in a 320px-wide container on a wide screen
- **THEN** it shows the compact summary

### Requirement: Inline size
`size="inline"` SHALL render one row of marks and labels without tags, descriptions or the actions slot.

#### Scenario: Inline
- **WHEN** `size="inline"` and an `actions` slot is passed
- **THEN** the actions are not rendered

### Requirement: Display-only use
Without `v-model` the stepper SHALL render no Back, Skip or Next, its steps SHALL NOT be focusable or clickable, and in the default size an `actions` slot SHALL render beside the steps.

#### Scenario: Actions
- **WHEN** an `actions` slot is passed in the default size without `v-model`
- **THEN** its content is rendered and no navigation button is present

### Requirement: Navigation buttons
With `v-model` bound the stepper SHALL render Back on the left (hidden on the first step; an icon button named by `backLabel`, default "Back"), the steps, and on the right Skip (only on an `optional` step; `skipLabel`, default "Skip") and Next (`nextLabel`, default "Continue"; `finishLabel`, default "Finish", on the last step). When the current id matches no step, no navigation SHALL render.

#### Scenario: Last step
- **WHEN** the last step is current
- **THEN** Next reads "Finish" and Back is shown

#### Scenario: First step
- **WHEN** the first, non-optional step is current
- **THEN** Back and Skip are absent and Next reads "Continue"

### Requirement: Navigation meta
In navigation mode a "Step n of N" meta label (with " · optional" on an optional step) SHALL sit on the bar's top edge, and upcoming optional steps SHALL be tagged "Optional".

#### Scenario: Optional step
- **WHEN** the second of four steps is current and optional
- **THEN** the meta label reads "Step 2 of 4 · optional"

### Requirement: Navigation actions
Back SHALL set the model to the previous step. Next SHALL set it to the next step, or emit `finish` on the last. Skip SHALL emit `skip` with the step, then advance the same way without running `beforeNext`.

#### Scenario: Finish and skip
- **WHEN** Next is clicked on the last step, and Skip on an optional step
- **THEN** `finish` is emitted for the first, and `skip` with the step followed by an advance for the second

#### Scenario: Back
- **WHEN** Back is clicked on the third step
- **THEN** the model becomes the second step's id

### Requirement: Guarded Next
`beforeNext(step)` SHALL run before Next moves on or finishes. On resolve the stepper SHALL advance. On rejection the step SHALL stay current and turn to the error state.

#### Scenario: Guard resolves
- **WHEN** Next is clicked and `beforeNext` resolves
- **THEN** the model moves to the next step

#### Scenario: Guard rejects
- **WHEN** `beforeNext` rejects with `new Error("Name is required")`
- **THEN** the model is unchanged and the current step is in the error state

### Requirement: Guard in flight
While `beforeNext` is pending, Next and the current step's mark SHALL show loading, and Back, Skip and done steps SHALL be locked, including when triggered from custom slots.

#### Scenario: Locked while running
- **WHEN** `beforeNext` is pending and a custom `#back` slot calls `go`
- **THEN** the model does not change

### Requirement: Guard error message
A rejection's message (an `Error`'s message, a string as is, otherwise "Something went wrong") SHALL replace the current step's tag and appear in a polite live region. It SHALL clear when the current step changes.

#### Scenario: String rejection
- **WHEN** `beforeNext` rejects with `"Upload failed"`
- **THEN** the current step's tag reads "Upload failed"

#### Scenario: Unknown rejection
- **WHEN** `beforeNext` rejects with `42`
- **THEN** the current step's tag reads "Something went wrong"

### Requirement: Invalid step blocks Next
When the current step has `valid: false`, Next SHALL be disabled, `invalidText` SHALL be shown right before it and referenced by Next's `aria-describedby`, and a custom `#next` slot's `go` SHALL NOT advance.

#### Scenario: Invalid step
- **WHEN** the current step has `valid: false` and `invalidText="Pick a channel"`
- **THEN** Next is disabled and "Pick a channel" is shown before it

### Requirement: Done steps are revisitable
In navigation mode, and only while no guard is running, each done step SHALL be a button named "Go to step n: label" that sets the model to that step. Current and upcoming steps SHALL NOT be buttons.

#### Scenario: Go back to a done step
- **WHEN** the first step is done and clicked
- **THEN** the model becomes the first step's id

### Requirement: Navigation slots
The stepper SHALL expose `#meta`, `#back`, `#skip`, `#next` and `#navigation` slots, each scoped with `{ go, loading, disabled, isFirst, isLast, step, index, total }` where `go` is that slot's own default action and `index` is 1-based. A slot SHALL replace only its own part.

#### Scenario: Custom next
- **WHEN** a `#next` slot is passed
- **THEN** it replaces only the Next button; Back, Skip and the meta label keep their defaults

### Requirement: Sticky
`sticky` SHALL pin the stepper to the top of its scroll container.

#### Scenario: Sticky
- **WHEN** `sticky` is set and the page scrolls
- **THEN** the stepper stays at the top of the scroll container

### Requirement: Accessible list
Steps SHALL be an ordered list labelled by `label` (default "Progress"), and the current item SHALL carry `aria-current="step"`. Visually hidden text SHALL stay readable by assistive technology.

#### Scenario: Screen reader
- **WHEN** the stepper renders without `v-model`
- **THEN** an `<ol>` with the label is present, exactly one item has `aria-current="step"`, and no step is a button
