# Spec Delta

## Purpose

`VCopyButton` copies a given value to the clipboard from an icon button and confirms the copy in its tooltip.

## ADDED Requirements

### Requirement: Copy and confirm
Clicking SHALL copy `value`, stop the click from propagating, and switch the icon and tooltip from "Copy <label>" to "Copied!" for 1.5s.

#### Scenario: Click in a table row
- **WHEN** the button inside a clickable row is clicked
- **THEN** the value is copied and the row's click handler does not run

### Requirement: Hidden without clipboard support
The button SHALL not render when the clipboard API is unavailable.

#### Scenario: Unsupported
- **WHEN** the clipboard is not supported
- **THEN** nothing is rendered

### Requirement: Accessible name
The button SHALL be `type="button"` with `aria-label` "Copy <label>" (`label` default "value").

#### Scenario: Label
- **WHEN** `label="order id"`
- **THEN** the accessible name is "Copy order id"
