# Spec Delta

## Purpose

`VUnsavedChangesModal` asks whether to discard unsaved changes, for any exit a screen controls; `NavigationGuardModal` uses it to guard route changes.

## ADDED Requirements

### Requirement: Controlled dialog
The modal SHALL open from an `open` prop and SHALL emit `confirm` from the leave button (`leaveLabel`, default "Discard & leave") and `cancel` from the keep-editing button (`confirmLabel`, default "Keep editing"), Escape and the backdrop.

#### Scenario: Escape
- **WHEN** the modal is open and Escape is pressed
- **THEN** `cancel` is emitted

### Requirement: Text from the caller
`title` and `description` SHALL be props, and a `description` slot SHALL replace the description text.

#### Scenario: Slot
- **WHEN** a description slot is passed
- **THEN** it replaces the description prop's text

### Requirement: Dialog focus
The modal SHALL be `role="dialog"` with `aria-modal`, SHALL move focus in on open, trap Tab, and return focus on close.

#### Scenario: Tab trap
- **WHEN** focus is on the last button and Tab is pressed
- **THEN** focus moves to the first focusable element in the modal

### Requirement: Route guard built on it
`NavigationGuardModal` SHALL keep its current API and behaviour and SHALL render through `VUnsavedChangesModal`.

#### Scenario: Leave route
- **WHEN** a guarded route change is attempted and "Discard & leave" is chosen
- **THEN** navigation proceeds, as before the change
