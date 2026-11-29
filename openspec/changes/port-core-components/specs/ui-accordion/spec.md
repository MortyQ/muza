# Spec Delta

## Purpose

`VAccordion` gains two header slots from so-platform `origin/dev` (f36d43f02): `#actions`, for controls on the header line that must not toggle the panel, and `#title`, which replaces only the title block and keeps the icon and the chevron.

## ADDED Requirements

### Requirement: Header actions outside the trigger
`VAccordion` SHALL render an `#actions` slot (scoped `{ item, index, isOpen }`) on each panel's header line, outside the header `<button>`. Without the slot the header markup and layout SHALL be unchanged.

#### Scenario: Switch in a row
- **WHEN** a panel's `#actions` slot holds a `VSwitch` and the switch is clicked
- **THEN** the switch changes and the panel does not open or close

#### Scenario: No actions
- **WHEN** `VAccordion` is used without `#actions` or `#title`
- **THEN** no actions element renders and the header layout matches the previous version

### Requirement: Title slot
`VAccordion` SHALL expose a `#title` slot (scoped `{ item, index, isOpen }`) that replaces the default title and subtitle inside the header button, keeping the item icon and the expand chevron. `header-<id>` and `header` SHALL still take precedence over it.

#### Scenario: Custom title
- **WHEN** a `#title` slot renders a label with a `VTag`
- **THEN** the header shows that content between the item icon and the chevron, and clicking it toggles the panel
