# Spec Delta

## Purpose

Marks a required form field the same way in `VInput`, `VSelect` and `VDatepicker`, for sighted users and for assistive technology.

## ADDED Requirements

### Requirement: Required marker
A field with `required` and a label SHALL draw an asterisk after the label in the danger colour, hidden from assistive technology, and SHALL keep the outlined label's notch wide enough for it.

#### Scenario: Marker
- **WHEN** `VInput` has `name="Email"` and `required`
- **THEN** the label shows "Email" followed by an asterisk

### Requirement: Announced as required
A required field's control SHALL carry `aria-required="true"`, in all three components.

#### Scenario: Datepicker
- **WHEN** `VDatepicker` has `required`
- **THEN** its input has `aria-required="true"`

### Requirement: Inferred from validation
When `required` is not set, a field whose `validation` carries a `required` rule SHALL be treated as required; an explicit `required` SHALL win either way.

#### Scenario: Explicit false
- **WHEN** `validation` has a required rule and `required` is `false`
- **THEN** no asterisk is drawn
