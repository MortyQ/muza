# Spec Delta

## Purpose

Keeps teleported floating content and tooltips where they belong: beside their trigger and inside the viewport.

## ADDED Requirements

### Requirement: Floating content stays inside the viewport horizontally
Teleported `VFloating` content that would cross the right or left viewport edge SHALL be shifted to keep an 8px margin from that edge; content that fits SHALL keep its aligned position.

#### Scenario: Right edge
- **WHEN** right-aligned content would extend past the right edge of a 1024px viewport
- **THEN** its right edge sits 8px inside the viewport

#### Scenario: Left edge
- **WHEN** content would start left of the viewport
- **THEN** it starts 8px from the left edge

### Requirement: Tooltip placed by its real width
`VTooltip` SHALL centre and clamp itself using its measured width, with no minimum width assumed.

#### Scenario: Narrow tooltip
- **WHEN** a 60px-wide tooltip is shown on top of a trigger
- **THEN** its centre is aligned with the trigger's centre
