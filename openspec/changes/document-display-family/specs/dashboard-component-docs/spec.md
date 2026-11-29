# Spec Delta

## ADDED Requirements

### Requirement: Display family on the template
Every page of the Display family (Tags & chips, Avatar, Stats & counts, Progress, Icons) SHALL be
written to the page template, with no "coming" note. Each component on those pages — VTag, VChip,
VAvatar, VStat, VCount, VSkeleton, VDate, VProgressBar, VMeter and VIcon — SHALL have its own
header, the Variants, Sizes and States blocks it has content for, Usage naming the alternative,
and type-checked Key props. No Display page SHALL keep a legacy demo section.

#### Scenario: Tag colours
- **WHEN** the reader opens Display → Tags & chips
- **THEN** VTag's Variants block shows each of solid, soft, outline and ghost across its colours,
  and its Sizes block shows xs, sm, md and lg

#### Scenario: A meter against a ceiling
- **WHEN** the reader opens Display → Progress
- **THEN** VMeter's Variants block shows `reach` and `stay-under`, and its States block shows a
  pending measurement, an unmeasured value (`null`) and a value over the threshold

#### Scenario: A component with one size
- **WHEN** the reader opens Display → Stats & counts
- **THEN** VCount and VDate have no Sizes block

#### Scenario: Nothing left pending
- **WHEN** the reader opens any Display page
- **THEN** no "variants, sizes and states coming" note is shown
