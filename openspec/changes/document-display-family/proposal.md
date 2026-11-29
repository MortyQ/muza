## Why

The guide's template is in place for Actions and Form controls. Display — the components that show
a value rather than collect one — still carries the old demos under a "coming" note, and three of
its components (VIcon, VMeter, VDate) have nothing but a header and a props table. A reader cannot
see which VTag colours exist, what an avatar does without a picture, or how a meter reads a
ceiling against a floor without opening the source.

## What Changes

Every Display page is written to the page template (header, Variants, Sizes, States, Usage, Key
props, a block left out when the component has nothing for it):

- **Tags & chips** — VTag: four variants across the colour set, an icon, the pill shape and a
  custom token; sizes xs–lg. VChip: filled, outlined and soft; sizes sm–lg; selected, disabled,
  closable and badge states; single and multiple selection through `v-model`.
- **Avatar** — VAvatar: initials, picture, square and circle, the online dot, the tone derived
  from the name and the explicit `tone`; sizes xs–xl and `customSize`.
- **Stats & counts** — VStat (default and danger tone, hint, a VCount in the slot; md and lg),
  VCount (the rolling figure), VSkeleton (line, disc and block, line sizes by type step) and VDate
  (default and custom format, `null`).
- **Progress** — VProgressBar (step text, percentage, sm–lg, the complete state at 100%) and
  VMeter (reach and stay-under, sm and md; pending, unmeasured and over-threshold).
- **Icons** — VIcon: by name, sizes, inherited and explicit colour, loading.

The legacy Display demos (VTag, VChip, VAvatar, VStat, VProgressBar) are deleted once their content
is in the new demos, and their `DOCS_SECTIONS` entries go with them. VIcon, VMeter and VDate leave
`pages/pending.ts`.

Not in this change: the other five families, the Home "Patterns" page, any change to
`@muzakit/ui` itself.

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `dashboard-component-docs`: the Display family is on the page template.

## Impact

`apps/muzakit-dashboard/src/features/component-docs` only: `pages/display/*.ts` (new),
`demos/display/**` (new demos, legacy ones removed), `constants.ts`, `pages/pending.ts`. No route
changes, no change to `@muzakit/ui`.
