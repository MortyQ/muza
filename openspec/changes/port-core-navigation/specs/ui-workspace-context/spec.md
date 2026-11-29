# Spec Delta

## Purpose

Defines the workspace and account menu that sits in the navigation sidebar. It covers what the
menu shows, which data formats it accepts, how it filters entries by permission, which entry it
treats as active, and what it reports when the user makes a choice.

## ADDED Requirements

### Requirement: Single-list format
Given a single list of workspaces and no sections, the menu SHALL show that list under one heading
only when it holds two or more workspaces. The active workspace SHALL be checked and not
selectable. Choosing another one SHALL report that workspace's id.

#### Scenario: Several workspaces
- **WHEN** the menu receives three workspaces with the second one active
- **THEN** the opened menu lists all three under the given heading, the second carries a check
  mark and cannot be chosen

#### Scenario: One workspace only
- **WHEN** the single list holds one workspace
- **THEN** no switch group is shown

#### Scenario: Choosing a workspace
- **WHEN** the user chooses a workspace that is not active
- **THEN** the menu closes and reports that workspace's id as a switch

### Requirement: Sectioned format
Given an ordered list of sections, the menu SHALL show each section as its own group under its own
heading, in the given order, between the menu head and the user block. A section with one entry
SHALL still show. When both sections and a single list are given, sections SHALL win.

#### Scenario: Two sections
- **WHEN** the menu receives a "Switch partnership" section followed by a "Switch workspace"
  section
- **THEN** both headings appear in that order, each followed by its own entries

#### Scenario: A section with one entry
- **WHEN** a section holds a single entry
- **THEN** the section is shown

#### Scenario: Both formats given
- **WHEN** the menu receives both sections and a single list
- **THEN** only the sections are shown

### Requirement: Section variants
Each section SHALL declare its variant. In a switch section the active entry carries a check mark
and cannot be chosen. In a link section every entry is a navigation row, and the current one is
marked as current but stays clickable.

#### Scenario: Switch section
- **WHEN** a switch section's active entry is shown
- **THEN** it carries a check mark and is disabled

#### Scenario: Link section
- **WHEN** a link section's current entry is shown
- **THEN** it is marked as current, shows a forward arrow and remains clickable

### Requirement: Permission gating
A section or an entry MAY name a permission. The menu SHALL show it only when the host's
permission check grants that permission. Without a host check, anything that names a permission
SHALL be hidden. A section left with no visible entries SHALL not render.

#### Scenario: Permission granted
- **WHEN** an entry names a permission and the host check grants it
- **THEN** the entry is shown

#### Scenario: Section denied
- **WHEN** a section names a permission that the host check denies
- **THEN** neither its heading nor its entries are shown

#### Scenario: Entry denied
- **WHEN** one entry of a section is denied
- **THEN** that entry is hidden and the rest of its section stays

#### Scenario: No host check
- **WHEN** an entry names a permission and the host supplied no permission check
- **THEN** the entry is hidden

### Requirement: Sectioned choice reports section and entry
In the sectioned format, choosing an entry SHALL close the menu, then report both the section id
and the entry id.

#### Scenario: Choosing a tools entry
- **WHEN** the user chooses entry `tools` in section `tools`
- **THEN** the menu closes and reports section `tools`, entry `tools`

### Requirement: Shared or per-section active entry
In the sectioned format, a menu-wide active id SHALL mark one entry across all sections as the only
active one. When a section sets its own active id, including an explicit null, that id SHALL
override the menu-wide id for that section only.

#### Scenario: Menu-wide active entry
- **WHEN** the menu-wide active id is `tools` and no section sets its own
- **THEN** "Tools" is the only active entry, and every other entry can be chosen

#### Scenario: Section-level override
- **WHEN** the menu-wide active id is `tools` and another section sets its own active id `a`
- **THEN** `a` is active in that section and "Tools" is active in its own section

#### Scenario: Section opts out with null
- **WHEN** a section sets its own active id to null
- **THEN** no entry of that section is active, whatever the menu-wide id

### Requirement: Menu head shows the active entry
The trigger and the menu head SHALL show the entry that the menu-wide active id matches, with that
section's caption, or the menu caption if the section has none. If nothing matches, they SHALL show
the active entry of the primary section (the first section when none is marked). An explicit
active label SHALL override the title.

#### Scenario: Matched menu-wide
- **WHEN** the menu-wide active id is `tools` and the tools section has a caption
- **THEN** the trigger and the head show "Tools" with that caption

#### Scenario: No menu-wide id
- **WHEN** no menu-wide active id is given and the primary section's active entry is "Vendor
  Central"
- **THEN** the trigger and the head show "Vendor Central"

#### Scenario: Label override
- **WHEN** an active label is given
- **THEN** the trigger and the head show it instead of the looked-up label

### Requirement: Initials tile
Every entry and the head SHALL carry a tile with up to two initials. The head tile SHALL take the
same identity colour as the row of the same entry. With no label to name, the head SHALL show the
signed-in user's initials, from the display name when one is given, and otherwise `?`.

#### Scenario: No workspace label
- **WHEN** nothing is active and the user is "Ada Lovelace"
- **THEN** the head tile reads `AL`

#### Scenario: Nothing to name
- **WHEN** there is neither a label nor a user
- **THEN** the head tile reads `?`

#### Scenario: Matching colours
- **WHEN** the head shows the third visible entry
- **THEN** its tile has the same identity colour as that entry's row

### Requirement: Trigger and user block
The trigger SHALL show the active label and a user line with the display name (or name), followed
by the role when one is given. The menu SHALL end with a user row that reports a profile request, a
log-out row that reports log-out, and an optional footer slot. Every choice SHALL close the menu
before it is reported.

#### Scenario: User line
- **WHEN** the user has display name "Ada" and role "Admin"
- **THEN** the trigger's second line reads "Ada · Admin"

#### Scenario: Profile and log-out
- **WHEN** the user chooses the user row, or the log-out row
- **THEN** the menu closes, then reports a profile request, or log-out

#### Scenario: Clickable head
- **WHEN** the head is made clickable and the user clicks it
- **THEN** the menu closes and reports a head click; an unclickable head reports nothing

### Requirement: Switching state
While a switch is in progress, the trigger SHALL show a loading indicator and every entry SHALL be
disabled, link entries included.

#### Scenario: Switching
- **WHEN** switching is on
- **THEN** every entry row is disabled and the trigger's chevron shows loading

### Requirement: Collapsed rail
When the sidebar is collapsed, the trigger SHALL show only the head tile, with the active label as
its title. Text, avatar and chevron SHALL return only after the sidebar has expanded, so that they
never reflow inside a rail that is still widening.

#### Scenario: Collapsed
- **WHEN** the menu is rendered collapsed
- **THEN** only the tile is visible and the trigger's title is the active label

### Requirement: Menu accessibility and placement
The trigger SHALL be a button that declares a menu popup and reflects its open state. The active
entry SHALL be marked as current. The menu SHALL open at the requested corner, and its panel SHALL
show no square backing behind its rounded corners.

#### Scenario: Open state
- **WHEN** the user opens the menu
- **THEN** the trigger reports it is expanded, and reports collapsed again once the menu closes

#### Scenario: Opening upwards
- **WHEN** the placement is a top corner
- **THEN** the menu opens above the trigger and grows from that corner

### Requirement: Dev-only misuse warnings
In development builds only, the menu SHALL warn when both formats are given and when an entry id
repeats across sections. It SHALL still render in both cases.

#### Scenario: Duplicate id
- **WHEN** two sections both hold an entry with id `a` in a development build
- **THEN** a warning names the duplicate id and the menu still renders
