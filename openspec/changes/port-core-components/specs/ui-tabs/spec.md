# Spec Delta

## Purpose

`VTab` is the library's tab strip: it selects a panel by id, by URL hash, or by route, with counts, loading states, overflow, and a keyboard model that browses before it selects.

## ADDED Requirements

### Requirement: Existing modes keep working
Tabs without `to` SHALL keep today's selection by `currentTabId`, the hash mode (`useHash`) and the controlled mode (`tabSelectionMode` with `tabSelected`).

#### Scenario: Hash mode
- **WHEN** `useHash` is set and the URL hash names the second tab
- **THEN** the second tab is active

### Requirement: Route mode selects the tab of the current route
When every tab has `to`, the active tab SHALL be the one whose route matches the current route exactly, else the longest matching path prefix, else the first tab. Route mode SHALL not touch the hash and SHALL render no panel.

#### Scenario: Nested route
- **WHEN** the route is `/reports/42` and tabs point to `/reports` and `/settings`
- **THEN** the `/reports` tab is active

### Requirement: Route mode navigates on selection
Selecting a tab in route mode SHALL push its `to`, respecting controlled mode.

#### Scenario: Click
- **WHEN** the `/settings` tab is selected
- **THEN** the router navigates to `/settings`

### Requirement: Mixed tabs are rejected
A tab set where only some tabs have `to` SHALL use the non-route mode and SHALL warn once in development.

#### Scenario: Mixed
- **WHEN** one of three tabs has `to`
- **THEN** a development warning is logged once and no navigation happens on selection

### Requirement: Counts
A tab with `count` SHALL show it formatted as a number beside the label, including 0; a tab without `count` SHALL show none. In the overflow menu the label SHALL read "Label (n)".

#### Scenario: Zero
- **WHEN** a tab has `count: 0`
- **THEN** "0" is shown

### Requirement: Loading states
While `loading` and no tabs have arrived, a skeleton strip SHALL show with `role="status"` and the label "Loading tabs". While `loading` with tabs, the panel SHALL show a loader when it is empty.

#### Scenario: Tabs arrive
- **WHEN** `loading` is true and tabs are present
- **THEN** the real strip is shown, not the skeleton

### Requirement: Active tab is always valid
The exposed `activeTabId` SHALL be `currentTabId` when it names a tab, otherwise the first enabled tab. The `tabs-right` slot SHALL receive it.

#### Scenario: Late tabs
- **WHEN** `currentTabId` is set before its tab arrives
- **THEN** the first tab is active until the named tab exists

### Requirement: Reset and actions target
`reset` SHALL select the first tab when it changes; `actionsTargetId` SHALL render an element with that id in the actions area for teleported content.

#### Scenario: Reset
- **WHEN** `reset` changes
- **THEN** the first tab becomes active

### Requirement: Instance-scoped ids
Tab and panel element ids SHALL be unique per tab set and SHALL NOT equal a hash value, so two tab sets can share a page and hash mode does not scroll to the tab.

#### Scenario: Two sets
- **WHEN** two tab sets with the same tab ids render on one page
- **THEN** no element id is duplicated

### Requirement: Keyboard browses, Enter selects
Arrow keys, Home and End SHALL move focus between enabled tabs without selecting; Enter and Space SHALL select the focused tab. The roving tab stop SHALL follow focus and fall back to the first visible enabled tab when the active tab is in overflow.

#### Scenario: Browse
- **WHEN** focus is on the first tab and ArrowRight is pressed
- **THEN** the second tab has focus and the first is still selected
