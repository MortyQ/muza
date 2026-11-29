## Context

`restructure-component-guide` (bef8a24) set up the registry (`DocsFamily` → `DocsPage` →
`DocsTemplate`), the template components and `defineKeyProps`, and wrote Actions and Form
controls as the reference. The Display family in `constants.ts` still points at legacy
`DOCS_SECTIONS` (`vtag`, `vchip`, `vavatar`, `vstat`, `vprogressbar`) and at pending templates
(`ICON_TEMPLATES`, `METER_TEMPLATES`, `DATE_TEMPLATES`) in `pages/pending.ts`. The reference to
copy is `pages/actions/buttons.ts` with `demos/actions/buttons/*`.

## Decisions

1. **One file per page, one demo per block.** `pages/display/{tagsChips,avatar,statsCounts,
   progress,icons}.ts` export `<PAGE>_TEMPLATES`, each demo is
   `demos/display/<page>/<Component><Block>.vue` (`VTagVariants.vue`, `VTagSizes.vue`, …), as on
   the Buttons page. No new template features.

2. **Blocks per component** — what each block shows, and which are left out:

   | Component | Variants | Sizes | States |
   |---|---|---|---|
   | VTag | solid / soft / outline / ghost × colours; icon left and right; `rounded`; `customColor` | xs sm md lg | — |
   | VChip | filled / outlined / soft; icon; badge | sm md lg | selected, disabled, closable; single and multiple `v-model` |
   | VAvatar | initials, picture; circle, square; `online`; tone from name vs `tone` | xs sm md lg xl, `customSize` | — |
   | VStat | default, danger; hint; VCount in the slot | md lg | loading (VSkeleton in place) |
   | VCount | a figure that rolls on change (button to change it) | — | — |
   | VSkeleton | line, disc, block | line by type step | — |
   | VDate | default format, custom format | — | `null` |
   | VProgressBar | step text, `showPercentage` | sm md lg | 0, mid, complete at 100 |
   | VMeter | reach, stay-under; label and hint | sm md | pending, `null`, over threshold |
   | VIcon | by name; inherited vs explicit colour | a few px sizes | loading |

   VTag's deprecated colour aliases (`error`, `gray`) are not shown; Key props names the
   canonical set.

3. **Usage names the alternative** for each component, among them: VTag vs VChip (a label vs a
   choice), VStat vs VCount (the block vs the bare figure), VProgressBar vs VMeter (progress of a
   task vs a reading against a threshold), VSkeleton vs VLoader (layout-shaped wait vs a spinner).

4. **VSkeleton stays on Stats & counts.** It is the stat block's loading state, and it is what the
   reader is looking at when they find it there.
   - **[SKEPTIC]** A skeleton is a wait, so it belongs with the loaders in Feedback.
   - **[ADVOCATE]** On Display it sits next to the block it stands in for, and the "one page per
     component" rule holds either way.
   - **[VERDICT]** Keep it here; Feedback → Loaders gets a "use VSkeleton instead" line in its
     Usage when that family is written.

5. **Legacy demos are deleted, not kept.** Every case a legacy demo covered is carried into a
   block first (checked by reading both), then the old file and its `DOCS_SECTIONS` entry are
   removed, as Actions and Form controls did.

6. **Implementation on Sonnet.** Mechanical: follow the reference page. Run as one subagent with
   `model: "sonnet"`; the owner's checks (browser, both themes) stay with the main session.

## Risks / Trade-offs

- Key props types and defaults are hand-written text and can drift; only names are checked.
- VCount's roll and VProgressBar's movement are animations; the demos give a button to change the
  value rather than animating on a timer, so the page is still at rest.
