# Spec Delta

## Purpose

Defines the dashboard's component guide: where it lives in the navigation, how a category page is
laid out, and how a reader moves between and within pages.

## ADDED Requirements

### Requirement: A sidebar group with one page per category
The sidebar SHALL show a **Components** group whose children are the category pages Base, Inputs,
Feedback, Layout, Overlay, Media, Navigation and Table, in that order, each at
`/components/<category>`. The former `/components-demo` and `/table-demo` items SHALL be gone.

#### Scenario: Drilling down
- **WHEN** the reader expands **Components** in the sidebar
- **THEN** the eight categories are listed, and choosing one opens its page with that item active

#### Scenario: Old links still work
- **WHEN** the reader opens `/components-demo` or `/table-demo`
- **THEN** they land on `/components/base` or `/components/table` respectively

### Requirement: Every category page has the same shape
A category page SHALL show the category title and a one-line intro, then one section per component
in the category. Each section SHALL show the component name, one sentence on what it is for, and
its live examples. Every component exported by `@muzakit/ui` that had a demo SHALL appear in exactly
one category.

#### Scenario: A section reads on its own
- **WHEN** the reader looks at the VSelect section on the Inputs page
- **THEN** it names VSelect, says what it is for, and shows its examples working

### Requirement: Sections are addressable
Each section SHALL carry an id derived from the component name in lower case (`vselect`). Opening a
category URL with that hash SHALL scroll the section into view below the page header.

#### Scenario: Deep link
- **WHEN** the reader opens `/components/inputs#vselect`
- **THEN** the page opens with the VSelect section at the top of the view, not hidden under a header

### Requirement: On-page navigation
A category page SHALL list its sections in an **On this page** navigation. Choosing an entry SHALL
scroll to its section and update the URL hash. The entry for the section currently in view SHALL be
marked. From 1280px wide the list SHALL stand in a sticky column beside the content; below that it
SHALL collapse to a single control above the sections, so the page never scrolls horizontally.

#### Scenario: Following along
- **WHEN** the reader scrolls from the VInput section to the VSelect section
- **THEN** the mark in the on-page list moves from VInput to VSelect

#### Scenario: Narrow screen
- **WHEN** the page is 390px wide
- **THEN** the on-page list is a single control above the sections and nothing overflows sideways
