# Spec Delta

## ADDED Requirements

### Requirement: Families by intent
The Components group SHALL contain the families Actions, Form controls, Display, Feedback,
Containers, Overlays, Navigation and Data, each a sidebar group of its pages (Data's Table page
being itself a group of Structure, Selection, Data and Layout). Every page SHALL live at
`/components/<family>/<page>`. Every component exported by `@muzakit/ui` that is meant for app use
SHALL be reachable from exactly one page.

#### Scenario: Finding a switch
- **WHEN** the reader opens Components → Form controls
- **THEN** a Toggles page is listed, and it shows VSwitch, VCheckbox and VSegmentedControl

#### Scenario: Old URLs
- **WHEN** the reader opens `/components/inputs` or `/components/table/selection`
- **THEN** they land on the matching new page (`/components/form-controls/text-input`,
  `/components/data/table-selection`)

### Requirement: One page template
A component page SHALL show, in this order: a header with the component name, a one-line
purpose and its import line; then Variants, Sizes, States, Usage and Key props. A block the
component has nothing for SHALL be omitted, not shown empty. States SHALL cover whichever of
default, disabled, loading, error and focus the component supports. Usage SHALL say when to use
the component and when to use something else instead, naming it.

#### Scenario: Buttons page
- **WHEN** the reader opens Actions → Buttons
- **THEN** they see every VButton variant, each size, the disabled and loading states, VButtonGroup,
  when to reach for a link or icon button instead, and the key props with their types and defaults

#### Scenario: A block with nothing to show
- **WHEN** a component has a single size
- **THEN** its page has no Sizes block

### Requirement: Key props cannot drift
Each key prop listed on a page SHALL be checked at build time against the props the component
actually declares. Listing a prop the component does not have SHALL fail the dashboard
type-check.

#### Scenario: A renamed prop
- **WHEN** a prop listed on the Buttons page is renamed in VButton
- **THEN** `vue-tsc --noEmit` on the dashboard fails until the page is updated

### Requirement: Pages not yet on the template say so
A page whose component has not yet been written to the template SHALL show its existing demos and
a short note that variants, sizes and states are still to come.

#### Scenario: Unfinished family
- **WHEN** the reader opens a Display page before that family is written
- **THEN** the existing demo works and the note is visible above it
