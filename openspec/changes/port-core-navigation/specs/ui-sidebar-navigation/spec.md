# Spec Delta

## Purpose

Defines how the navigation sidebar decides which nav item, and which chain of ancestors, is active
for the current route. This includes the opt-in ways an item stays lit on routes it does not point
at directly.

## ADDED Requirements

### Requirement: Exact match first
The sidebar SHALL first look for an item whose destination is exactly the current route, by path or
by route name. Of the exact matches, the first one in menu order SHALL win, and no other rule is
consulted.

#### Scenario: Exact path
- **WHEN** the current path is `/reports` and an item points at `/reports`
- **THEN** that item is active, and its ancestors are on the active path

#### Scenario: Exact match outranks a nested one
- **WHEN** one item points exactly at the current route and another opts into nested matching for
  a parent of it
- **THEN** the exact item is active

### Requirement: Opt-in nested matching
An item that opts into nested matching and points at a named route SHALL be active while that route
name is anywhere in the current route's matched chain. This applies only when no exact match exists.
An item that does not opt in SHALL never match a nested route.

#### Scenario: Details page under a section
- **WHEN** an item opts into nested matching for route `reports`, and the current route is
  `report-details`, nested under `reports`
- **THEN** that item is active

#### Scenario: Without the flag
- **WHEN** the same item does not opt in
- **THEN** no item is active on `report-details`

### Requirement: Extra route names
An item MAY name extra routes on which it stays active even though they are neither its own route
nor nested under it. The sidebar SHALL check these last, after the exact match and nested matching.
It SHALL check them against every name in the current route's matched chain.

#### Scenario: Sibling details page
- **WHEN** an item points at `orders` and names `order-details` as an extra route, and the current
  route is the sibling `order-details`
- **THEN** that item is active, and its ancestors are on the active path

#### Scenario: Nested match outranks extra names
- **WHEN** item A opts into nested matching for a route in the current chain, and item B names the
  current route as an extra route
- **THEN** item A is active

### Requirement: No match clears the highlight
When no rule matches the current route, the sidebar SHALL hold no active item and an empty active
path.

#### Scenario: Unknown route
- **WHEN** the current route is not reached by any item, by any rule
- **THEN** no item is active and no ancestor is on the active path
