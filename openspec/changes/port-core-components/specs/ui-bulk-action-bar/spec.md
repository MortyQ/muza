# Spec Delta

## Purpose

`VBulkActionBar` floats over the page while rows are selected, shows the count, and offers select-all, clear and the caller's bulk actions.

## ADDED Requirements

### Requirement: Visible while something is selected
The bar SHALL render only while the selection model holds at least one item, and SHALL show "N selected".

#### Scenario: Empty selection
- **WHEN** the model is empty
- **THEN** the bar is not rendered

### Requirement: Select all and clear
When `items` is given and the selection is smaller, a "Select all N" button SHALL select every item. A "Clear selection" button SHALL empty the model and emit `clear`.

#### Scenario: Select all
- **WHEN** 2 of 10 items are selected and "Select all 10" is pressed
- **THEN** the model holds all 10 items

### Requirement: Clear on context change
When `clearOn` changes by value, the bar SHALL clear a non-empty selection; a new object with the same content SHALL NOT clear it.

#### Scenario: Filter change
- **WHEN** `clearOn` changes from `{status:"a"}` to `{status:"b"}`
- **THEN** the selection is cleared

### Requirement: Above a fullscreen table
The bar SHALL stay visible above a table shown fullscreen.

#### Scenario: Fullscreen
- **WHEN** the table is fullscreen and rows are selected
- **THEN** the bar renders above the fullscreen table

### Requirement: Actions slot
An `actions` slot SHALL hold the caller's bulk actions.

#### Scenario: Actions
- **WHEN** an actions slot is passed
- **THEN** it renders inside the bar
