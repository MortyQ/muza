# Spec Delta

## Purpose

`VAvatar` gains an explicit `tone` from so-platform `origin/dev` (f36d43f02), for lists where neighbouring initials must differ, which a name hash cannot promise.

## ADDED Requirements

### Requirement: Explicit initials tone
`VAvatar` SHALL accept an optional numeric `tone` that picks one of its 8 initials tones (absolute value, truncated, modulo 8) instead of hashing `name`. Without `tone` the hash SHALL decide as before. The tone SHALL apply only when no image is shown.

#### Scenario: Neighbours differ
- **WHEN** two avatars with the same `name` get `tone` 0 and `tone` 1
- **THEN** they carry different tone classes

#### Scenario: Out of range
- **WHEN** `tone` is `-9.7`
- **THEN** the avatar uses tone 1

#### Scenario: No tone
- **WHEN** `tone` is not set
- **THEN** the tone comes from the name hash, unchanged from before
