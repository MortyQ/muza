# Spec Delta

## Purpose

`VActionMenu` puts a list of actions behind one "more" button, with menu semantics and a full keyboard model.

## ADDED Requirements

### Requirement: Items run their action
Each item (`{ id?, label, icon, variant?, onSelect }`) SHALL run `onSelect` and close the menu when chosen. A `ghost` item SHALL be disabled.

#### Scenario: Select
- **WHEN** an item is clicked
- **THEN** its `onSelect` runs once and the menu closes

### Requirement: Menu semantics
The trigger SHALL carry `aria-haspopup="menu"`, `aria-expanded` and the `label` (default "More actions"); the list SHALL be `role="menu"`; items SHALL be `role="menuitem"` with roving focus.

#### Scenario: Roles
- **WHEN** the menu is open
- **THEN** the trigger has `aria-expanded="true"` and every item has `role="menuitem"`

### Requirement: Keyboard
On open, focus SHALL move to the first item. ArrowUp and ArrowDown SHALL move between items and wrap; Home and End SHALL jump; Tab SHALL close the menu. Focus SHALL return to the trigger on close when it would otherwise be lost.

#### Scenario: Wrap
- **WHEN** focus is on the last item and ArrowDown is pressed
- **THEN** the first item has focus

### Requirement: Placement
`placement` SHALL accept `bottom-left`, `bottom-right`, `top-left` and `top-right` (default `top-right`).

#### Scenario: Placement
- **WHEN** `placement="bottom-left"` is set
- **THEN** the menu opens below the trigger, aligned to its left
