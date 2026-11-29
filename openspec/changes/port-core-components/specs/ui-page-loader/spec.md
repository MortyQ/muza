# Spec Delta

## Purpose

`VPageLoader` stands in for a whole page or a content box while it loads, without flashing on fast waits and without restarting when one loader hands over to another.

## ADDED Requirements

### Requirement: Text from the caller
The loader SHALL show a `title` (default "Loading") and, when given, an `eyebrow` and a `description`. A change of any text SHALL crossfade instead of jumping.

#### Scenario: Optional lines
- **WHEN** the loader is rendered with only a title
- **THEN** no eyebrow and no description element is rendered

#### Scenario: Text change
- **WHEN** the title changes while the loader is visible
- **THEN** the new title replaces the old one through a crossfade

### Requirement: Window or box
The `placement` prop SHALL be `"fill"` (default, fills its container) or `"window"` (centred in the viewport).

#### Scenario: Window placement
- **WHEN** `placement="window"` is set
- **THEN** the loader is positioned against the viewport, not its parent

### Requirement: No flash on a fast wait
The loader SHALL stay invisible for `delay` milliseconds (default 150) after mounting and SHALL clear its timer on unmount.

#### Scenario: Fast load
- **WHEN** the loader unmounts before the delay ends
- **THEN** it never became visible and no timer remains

#### Scenario: Slow load
- **WHEN** the delay elapses
- **THEN** the loader fades in

### Requirement: Handover between loaders
A loader that mounts while another loader is visible, or within 200ms of one leaving, SHALL show at once and SHALL continue the same animation phase.

#### Scenario: Layout swap
- **WHEN** an outer layout's loader unmounts and an inner layout's loader mounts 100ms later
- **THEN** the inner loader is visible immediately and its animation is in phase with the outer one's

### Requirement: Reduced motion
Under `prefers-reduced-motion: reduce` the loader SHALL show the finished page without the build animation and SHALL only pulse opacity.

#### Scenario: Reduced motion
- **WHEN** the user prefers reduced motion
- **THEN** no transform animation runs

### Requirement: Announced to assistive technology
The loader SHALL be a polite live status whose accessible text is the title; decorative parts SHALL be hidden from assistive technology.

#### Scenario: Screen reader
- **WHEN** the loader mounts
- **THEN** it has `role="status"` and `aria-live="polite"`, and the illustration is `aria-hidden`

### Requirement: Both themes from tokens
Every colour SHALL come from `--ui-*` tokens, so the loader follows the light and dark themes. No hue outside the palette SHALL be introduced.

#### Scenario: Dark theme
- **WHEN** `data-theme="dark"` is set
- **THEN** the loader's surfaces and accent resolve to the dark token values
