# Spec Delta

## Purpose

Behaviour additions to existing `@muzakit/ui` controls that core gained after taking muzakit's look: an input end for an attached control, a wrapping segmented control, a fully controlled switch, a datepicker menu that escapes clipping, a modal description, and readable disabled select options.

## ADDED Requirements

### Requirement: Input attached end
`VInput` with `attachedEnd` SHALL square its end corners so a control can sit flush against it.

#### Scenario: Attached
- **WHEN** `attachedEnd` is set
- **THEN** the field's end corners have no radius and the start corners keep theirs

### Requirement: Segmented control wraps
`VSegmentedControl` with `wrap` SHALL let segments flow onto new rows within its container, and the selection pill SHALL follow the selected segment's row and height.

#### Scenario: Second row
- **WHEN** `wrap` is set and the selected segment sits on the second row
- **THEN** the pill is drawn on the second row under that segment

### Requirement: Switch is fully controlled
`VSwitch`'s native checkbox SHALL always reflect the model; when the parent does not accept a change, the box SHALL stay on the model value and the next click SHALL request the same change again.

#### Scenario: Refused change
- **WHEN** the model is false, the switch is clicked, and the parent keeps false
- **THEN** the input stays unchecked and a second click emits `true` again

### Requirement: Datepicker menu escapes clipping
`VDatepicker`'s menu SHALL render at the document body, keep the theme's colours there, and let a consumer's own `teleport` setting win.

#### Scenario: In a modal
- **WHEN** the datepicker is opened inside a modal with a scrolling body
- **THEN** the menu is fully visible above the modal

### Requirement: Datepicker label moves without layout
`VDatepicker`'s floating label SHALL move between rest and raised positions by transform only, without animating layout properties.

#### Scenario: Open while calendar builds
- **WHEN** the field is focused
- **THEN** the label animates smoothly without pausing

### Requirement: Modal description
`VModal` SHALL accept an optional `description` rendered under the title and referenced by `aria-describedby`; without it no description element SHALL render.

#### Scenario: Description
- **WHEN** `description="This cannot be undone"` is set
- **THEN** the dialog's `aria-describedby` points to an element with that text

### Requirement: Theme switch thumb honours reduced motion
`VThemeSwitcher`'s toggle thumb SHALL not slide under `prefers-reduced-motion: reduce`.

#### Scenario: Reduced motion
- **WHEN** the user prefers reduced motion and the theme is toggled
- **THEN** the thumb moves without a transition

### Requirement: Disabled select options stay readable in both themes
A disabled option in `VSelect`'s teleported list SHALL keep the list's own surface as its background, overriding vue-multiselect's `!important` light-grey fill, so its text stays readable in the dark theme (so-platform `origin/dev` f36d43f02).

#### Scenario: Disabled option in dark
- **WHEN** the theme is dark and the open list has a disabled option
- **THEN** the option's computed background is transparent and it reads as dimmed text on the list surface
