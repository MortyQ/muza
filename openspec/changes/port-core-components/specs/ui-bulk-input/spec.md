# Spec Delta

## Purpose

`VBulkInput` is a single filter field that takes either one identifier or a pasted list of them, with a list editor for reviewing the list. Its parsing helpers are public so other code splits lists the same way.

## ADDED Requirements

### Requirement: Value is a list of identifiers
The model SHALL be `string[]`: empty for no value, one item for a single typed value, two or more for a list. It SHALL emit only when the list actually changes.

#### Scenario: Same list
- **WHEN** the committed list equals the current model
- **THEN** nothing is emitted

### Requirement: Single value input
While focused the field SHALL keep the raw draft, so typing a separator does not split early. Leaving the field SHALL commit the draft unless focus moves to a control inside the field. Clearing SHALL commit `[]`.

#### Scenario: Blur commits
- **WHEN** "A1" is typed and focus leaves the field
- **THEN** the model becomes `["A1"]`

### Requirement: Debounced typing
`debounce` (`false` default, `true` = 800ms, or a number) SHALL commit typing after the delay; a blur within the delay SHALL commit immediately and the timer SHALL be cleared on unmount.

#### Scenario: Debounce
- **WHEN** `debounce` is 300 and typing stops for 300ms
- **THEN** the draft is committed

### Requirement: Paste of a list commits at once
Pasting text with two or more items SHALL commit the list immediately; a single pasted item SHALL behave like typing.

#### Scenario: Paste
- **WHEN** "A, B, C" is pasted
- **THEN** the model becomes `["A","B","C"]`

### Requirement: List collapses into a chip
With two or more items the field SHALL show a chip "`chipLabel` N" instead of text. The chip SHALL be keyboard-operable and open the editor on Enter or Space; closing the chip SHALL commit `[]`.

#### Scenario: Chip keyboard
- **WHEN** the chip has focus and Enter is pressed
- **THEN** the list editor opens

### Requirement: List editor
A button attached to the field's end SHALL open a popover editor with one item per line, counts of items, unique items and removed duplicates, a separator hint, and Clear, Cancel and Apply. Apply SHALL commit the de-duplicated list; Cancel SHALL leave the model unchanged.

#### Scenario: Duplicates
- **WHEN** the editor holds "A\nB\nA" and Apply is pressed
- **THEN** the model becomes `["A","B"]` and the editor reported one duplicate removed

### Requirement: Configurable separators
`separators` SHALL default to new line, comma, semicolon and tab; an empty list SHALL fall back to the default.

#### Scenario: Custom separators
- **WHEN** `separators` is `["|"]` and "A|B" is pasted
- **THEN** the model becomes `["A","B"]`

### Requirement: Parsing helpers
The library SHALL export helpers that split text on separators (trimming, dropping empties), de-duplicate case-sensitively in first-seen order while counting duplicates, test for a separator, and describe separators in words.

#### Scenario: Describe
- **WHEN** the default separators are described
- **THEN** the text reads "new line, comma, semicolon or tab"

### Requirement: Domain-neutral texts
Every visible text (placeholder, chip label, list title) SHALL come from props; nothing SHALL name a domain.

#### Scenario: Labels
- **WHEN** `chipLabel="SKUs"` is set and three items are committed
- **THEN** the chip reads "SKUs 3"
