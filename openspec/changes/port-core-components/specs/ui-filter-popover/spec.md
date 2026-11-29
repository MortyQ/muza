# Spec Delta

## Purpose

`VFilterPopover` packs a set of single-choice filters into one trigger button and popover, bound to one filter object, so a toolbar shows what is applied without a row of controls.

## ADDED Requirements

### Requirement: Groups are config
Filters SHALL be described by `groups` (`{ key, title, options, defaultValue, chipPrefix? }`), where `key` is typed to the model's string or number keys, so a misspelt key or an array-valued key fails type-checking.

#### Scenario: Wrong key
- **WHEN** a group's key names a field holding an array
- **THEN** type-checking fails

### Requirement: One value object, partial writes
The model SHALL be one object. A change SHALL write a new object with only that group's key replaced, never mutating the bound object.

#### Scenario: Guarded setter
- **WHEN** the owner's computed setter declines a write
- **THEN** the control shows the bound value, not the refused one

### Requirement: Immediate apply
Selecting an option SHALL update the model at once, with no Apply step.

#### Scenario: Select option
- **WHEN** an option is selected in a group
- **THEN** `update:modelValue` is emitted immediately

### Requirement: Summary and count
A group SHALL count as applied when its value differs from `defaultValue` and matches an option. The trigger SHALL show `label` (default "Filters"), the applied option labels joined with ", " and truncated, and a count badge.

#### Scenario: Unknown value
- **WHEN** a value matches no option
- **THEN** it is not counted or summarised

### Requirement: Removable chips
Each applied filter SHALL show as a closable chip; closing it SHALL reset that key to its `defaultValue`.

#### Scenario: Close chip
- **WHEN** a chip is closed
- **THEN** the model's key returns to the default

### Requirement: Custom group control
A slot named after a group key SHALL replace that group's segmented control and receive `{ value, update }`; the group title SHALL stay.

#### Scenario: Slot
- **WHEN** a slot for key `status` is passed
- **THEN** it renders under the "status" group title instead of the segmented control
