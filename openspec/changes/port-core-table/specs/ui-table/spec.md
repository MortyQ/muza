# Spec Delta

## Purpose

Pins down the behaviour of `@muzakit/ui`'s VTable that apps rely on beyond its props: selection,
the empty state, its resting chrome and the helpers it exports for laying out the page around it.

## ADDED Requirements

### Requirement: Select-all cascades to descendants in dependent mode
When multi-select runs in dependent mode with `selectChildren` on, the header checkbox SHALL select
or clear every selectable row's descendants together with the row, exactly as that row's own
checkbox does, whether or not the row is expanded. With `selectOnlyVisible` on, only visible
descendants SHALL cascade.

#### Scenario: Select all with collapsed parents
- **WHEN** a dependent-mode table with `selectChildren` shows two collapsed parents and the header checkbox is clicked
- **THEN** both parents and every descendant of each are in `update:selected-rows`

#### Scenario: Clear all with collapsed parents
- **WHEN** every row and descendant is selected and the header checkbox is clicked
- **THEN** `update:selected-rows` emits an empty list

#### Scenario: Only visible descendants
- **WHEN** `selectOnlyVisible` is on, one parent is expanded and one collapsed, and the header checkbox is clicked
- **THEN** the expanded parent's visible children are selected and the collapsed parent's children are not

#### Scenario: No cascade without selectChildren
- **WHEN** dependent mode runs with `selectChildren` off and the header checkbox is clicked
- **THEN** only the rows themselves are selected

#### Scenario: Independent mode is unchanged
- **WHEN** selection runs in independent mode and the header checkbox is clicked
- **THEN** no descendant of a collapsed row is selected

### Requirement: A custom empty state replaces the default copy
When the table has no rows and is not loading, content passed to `#empty-state` SHALL replace the
default icon, title and description. When that content renders nothing, the default copy SHALL
show. Standalone `TableEmptyState` SHALL treat its default slot the same way.

#### Scenario: Slot content replaces the copy
- **WHEN** VTable has no rows and `#empty-state` holds a button
- **THEN** the button renders and the default icon, title and description do not

#### Scenario: Slot that renders nothing
- **WHEN** `#empty-state` holds only an element whose `v-if` is false
- **THEN** the default icon, title and description render

#### Scenario: No slot
- **WHEN** VTable has no rows and no `#empty-state`
- **THEN** the default copy renders and no empty slot wrapper is in the DOM

#### Scenario: Slot content stays interactive
- **WHEN** `#empty-state` holds a button and the user clicks it
- **THEN** the button's click handler runs

### Requirement: The table rests at card elevation
The table wrapper SHALL take the resting card elevation, `--ui-shadow-sm`, in both themes. The
floating elevation, `--ui-shadow-lg`, SHALL stay on what floats above it: menus, dialogs, the
export dropdown and the fullscreen panel.

#### Scenario: Wrapper shadow in both themes
- **WHEN** a VTable renders under `data-theme="light"` and then `data-theme="dark"`
- **THEN** the wrapper's computed `box-shadow` equals `--ui-shadow-sm` resolved in that theme

### Requirement: Scrollbars show only while in use
The table's scroll container SHALL draw no scrollbar track, and its thumb SHALL be transparent
until the container scrolls, stay visible for 800 ms after the last scroll event, and stay visible
while the pointer is on it or drags it. Scroll handling SHALL NOT block scrolling.

#### Scenario: Idle and scrolling
- **WHEN** the container scrolls and then stays still for 800 ms
- **THEN** it carries the scrolling state during the scroll and loses it 800 ms after

#### Scenario: Thumb under the pointer
- **WHEN** the pointer rests on the thumb in Safari while the table is idle
- **THEN** the thumb is visible

#### Scenario: Passive scroll listener
- **WHEN** VTable mounts
- **THEN** its scroll listener on the container is registered as passive

### Requirement: The toolbar search stays narrow
The toolbar's search column SHALL be at most 280px wide, so the `toolbar-filters` slot sits next to
it. In a toolbar 500px wide or narrower, the search SHALL take the full row.

#### Scenario: Wide toolbar
- **WHEN** a table with `toolbar.search` and a `#toolbar-filters` slot renders 1200px wide
- **THEN** the search column is at most 280px wide and the filters start within one gap of its right edge

#### Scenario: Narrow toolbar
- **WHEN** the same table renders 400px wide
- **THEN** the search column fills the toolbar row

### Requirement: Header height and checkbox column do not follow rowHeight
`rowHeight` SHALL size body rows only. The header row height and the selection checkbox column
width SHALL be those of the default row, whatever `rowHeight` is.

#### Scenario: Taller rows
- **WHEN** one table renders with the default row height and another with `rowHeight` 64, both selectable
- **THEN** both have the same header height and the same checkbox column width, and the second's body rows are 64px

#### Scenario: Default row
- **WHEN** a table renders with the default row height
- **THEN** the header is one spacing step below the row and the checkbox column is as wide as the row is tall

### Requirement: The library exports a viewport-filling table height
`@muzakit/ui` SHALL export `tableHeight(offset, { vh, pagination, toolbar })` returning a CSS height
for VTable's `height` prop, plus `TABLE_PAGINATION_HEIGHT` and `TABLE_TOOLBAR_HEIGHT`, the rendered
heights of VTable's pagination bar and toolbar row. A negative offset SHALL count as none.

#### Scenario: Offset only
- **WHEN** `tableHeight(198)` is called
- **THEN** it returns `calc(100vh - 198px)`

#### Scenario: Pagination and toolbar budgeted
- **WHEN** `tableHeight(182, { toolbar: true, pagination: true })` is called
- **THEN** it returns `calc(100vh - Npx)` with N = 182 + `TABLE_TOOLBAR_HEIGHT` + `TABLE_PAGINATION_HEIGHT`

#### Scenario: Nothing subtracted
- **WHEN** `tableHeight(0, { vh: 80 })` or `tableHeight(-20)` is called
- **THEN** it returns `80vh` or `100vh` respectively

#### Scenario: Constants match the rendered chrome
- **WHEN** a VTable with a toolbar and pagination renders in a browser at the default scale
- **THEN** the toolbar row measures `TABLE_TOOLBAR_HEIGHT` px and the pagination bar `TABLE_PAGINATION_HEIGHT` px

### Requirement: The fullscreen panel's modal id is public
`@muzakit/ui` SHALL export `TABLE_FULLSCREEN_MODAL_ID`, the id under which a fullscreen VTable
registers in the modal registry, so an overlay can read that entry's live z-index.

#### Scenario: Reading the fullscreen z-index
- **WHEN** a VTable enters fullscreen and app code reads `useModalRegisterer().getZIndex.value(TABLE_FULLSCREEN_MODAL_ID)`
- **THEN** the value equals the fullscreen panel's z-index, and reading it registers and unregisters nothing
