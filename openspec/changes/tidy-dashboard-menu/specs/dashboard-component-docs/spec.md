# Spec Delta

## ADDED Requirements

### Requirement: Table is a group of four pages
Under **Components**, **Table** SHALL be a group whose children are Structure, Selection, Data and
Layout, each at `/components/table/<page>`, together holding every table example. Opening
`/components/table` SHALL redirect to `/components/table/structure`. While any of the four is open,
both **Components** and **Table** SHALL be on the active path in the sidebar.

#### Scenario: Third level
- **WHEN** the reader opens Components → Table → Selection
- **THEN** the Selection page shows the selection examples, Selection is the active item, and
  Table and Components are expanded and on the active path

#### Scenario: Old table link
- **WHEN** the reader opens `/table-demo` or `/components/table`
- **THEN** they land on `/components/table/structure`

### Requirement: Only real pages in the sidebar
The sidebar SHALL list Home and the Components group only. Placeholder pages (Reports, Analytics,
Settings) SHALL not exist. The workspace menu's Profile action SHALL open a `/profile` page that
shows the signed-in user's name, email and role, and that page SHALL not appear in the sidebar.

#### Scenario: Profile from the workspace menu
- **WHEN** the reader chooses Profile in the workspace menu
- **THEN** `/profile` opens with their name, email and role, and no sidebar item is active
