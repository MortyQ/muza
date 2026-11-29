# Spec Delta

## ADDED Requirements

### Requirement: Home shows assembled patterns
The Home page SHALL show five live patterns in this order: Filtered table, Detail drawer, KPI row,
Settings form and Screen states. Each pattern SHALL have a title, one line saying when to use it,
and a "Built from" list linking each component it uses to that component's guide page. Home SHALL
NOT show single-component showcases.

#### Scenario: Following a link
- **WHEN** the reader clicks VSelect in the Filtered table's "Built from" list
- **THEN** they land on `/components/form-controls/select`

### Requirement: Filtered table
The Filtered table SHALL filter its rows by a search box, a status select and the header's date
range, and SHALL return to page 1 when any of them changes. Selecting rows SHALL raise a bulk
action bar with the selection count. When no row matches, the table's own empty state SHALL show,
with the table's header and toolbar still on screen.

#### Scenario: Narrowing the list
- **WHEN** the reader is on page 3 and picks a status
- **THEN** the table shows page 1 of the matching rows

#### Scenario: Nothing matches
- **WHEN** the search matches no row
- **THEN** the table shows its empty state and the filters stay visible and editable

### Requirement: Detail drawer follows the clicked row
Clicking a Filtered table row SHALL open a drawer for that record. While a record is loading the
drawer SHALL show a loader instead of any other record's body, and SHALL show the error branch if
the load fails.

#### Scenario: Clicking a second row quickly
- **WHEN** the reader clicks row A, then row B before A's details arrive
- **THEN** the drawer shows B's title with a loader, then B's body, and never A's body

### Requirement: KPI row
The KPI row SHALL show at least four figures computed for the header's date range and
granularity. Each card SHALL keep its size while waiting, with a skeleton in place of its figure,
and the row SHALL never be replaced by a single page loader.

#### Scenario: Changing the date range
- **WHEN** the reader changes the header date range
- **THEN** each card shows its skeleton, then the new figure, without the row moving

### Requirement: Settings form guards its edits
The Settings form SHALL enable Save and Cancel only when a value differs from the saved one, SHALL
block Save while a field is invalid, and SHALL confirm a save with a toast. Leaving Home with
unsaved edits SHALL ask the reader to stay or discard.

#### Scenario: Leaving with edits
- **WHEN** the reader edits a field and clicks another menu item
- **THEN** a dialog asks whether to discard the changes, and staying keeps the edit

### Requirement: Screen states side by side
The Screen states pattern SHALL switch one block between content, loading, empty and error. The
empty state SHALL offer an action, and the error state SHALL offer Retry, which goes through
loading back to content.

#### Scenario: Retrying
- **WHEN** the reader picks Error and clicks Retry
- **THEN** the block shows loading, then content
