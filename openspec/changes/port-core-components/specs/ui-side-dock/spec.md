# Spec Delta

## Purpose

`VSideDock` is a non-modal panel on the right edge of a page region. Collapsed, it is a slim strip that keeps a badge and a status in view. Open, it sits beside the content or over it, depending on the width.

## ADDED Requirements

### Requirement: Collapsed strip
When closed, the dock SHALL render a strip button with `icon` (default `lucide:panel-right`), `title`, badge and indicator. Its accessible name SHALL combine the title, badge and `indicatorLabel`, and it SHALL carry `aria-expanded` and `aria-controls`.

#### Scenario: Open from strip
- **WHEN** the strip is clicked
- **THEN** `update:open` is emitted with `true`

### Requirement: Open state is a two-way model
`v-model:open` SHALL own the open state; the dock SHALL work both controlled and from its own clicks.

#### Scenario: Controlled close
- **WHEN** the parent sets `open` to false
- **THEN** the panel closes

### Requirement: Panel
The open panel SHALL be a labelled region with a header (title, `header-actions` slot, close button labelled `closeLabel`, default "Close <title>"), the default slot as body, and a `footer` slot rendered only when provided. Width SHALL follow `width` `{ min, ratio, max }` (default 300px / 22% / 440px).

#### Scenario: No footer
- **WHEN** no footer slot is passed
- **THEN** no footer element is rendered

### Requirement: Badge and indicator
`badge` SHALL hide for `0`, `null` and `""` and SHALL read "99+" above 99. `indicator` (`warning`, `error`, `info`, `success`) SHALL show a status mark independent of the badge.

#### Scenario: Large badge
- **WHEN** `badge` is 140
- **THEN** the strip shows "99+"

### Requirement: Responsive modes
At 1280px and wider the open panel SHALL be a column beside the content; from 768px to 1279px it SHALL overlay the content; below 768px it SHALL be a full-screen sheet and the strip SHALL be hidden.

#### Scenario: Phone
- **WHEN** the viewport is 390px wide
- **THEN** the strip is not shown and the open panel covers the screen

### Requirement: Content mounting
The body SHALL mount only while open unless `keepMounted` is true, in which case it SHALL stay mounted and keep its state while closed.

#### Scenario: Keep a form
- **WHEN** `keepMounted` is set, a field is edited, and the dock is closed and reopened
- **THEN** the edit is still there

### Requirement: Focus and keyboard
Opening SHALL move focus to the panel; Escape inside the panel SHALL close it; closing SHALL return focus to the strip, or to the element that opened it when the strip is hidden. Focus SHALL NOT be trapped.

#### Scenario: Escape
- **WHEN** focus is inside the open panel and Escape is pressed
- **THEN** the dock closes and the strip has focus

### Requirement: Motion
Opening and closing SHALL animate; under reduced motion only opacity SHALL change.

#### Scenario: Reduced motion
- **WHEN** the user prefers reduced motion
- **THEN** the panel fades without sliding
