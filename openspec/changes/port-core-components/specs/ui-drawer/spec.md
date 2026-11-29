# Spec Delta

## Purpose

`VDrawer` gains a `#subheader` slot from so-platform `origin/dev` (c3b76f1ba, in f36d43f02's range): controls pinned under the title, such as a search field or filters, while the body scrolls beneath them.

## ADDED Requirements

### Requirement: Pinned subheader
`VDrawer` SHALL render a `#subheader` slot between the header and the content when it is passed. The subheader SHALL NOT scroll with the content, and the divider that normally sits under the header SHALL sit under the subheader instead. Without the slot no subheader element SHALL render and the header SHALL keep its divider.

#### Scenario: Search under the title
- **WHEN** a drawer has a `#subheader` with a search field and its content overflows
- **THEN** scrolling the content leaves the search field in place, with one divider below it

#### Scenario: No subheader
- **WHEN** no `#subheader` slot is passed
- **THEN** no subheader element renders and the header has its divider
