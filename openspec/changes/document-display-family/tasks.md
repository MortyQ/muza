# Tasks

## 1. Display — `docs(dashboard): write the Display family to the template`

- [x] 1.1 Tags & chips: `pages/display/tagsChips.ts`, VTag and VChip blocks per design 2; usage;
  key props. Verify: `vue-tsc` passes.
- [x] 1.2 Avatar: VAvatar blocks, usage, key props.
- [x] 1.3 Stats & counts: VStat, VCount, VSkeleton, VDate blocks, usage, key props.
- [x] 1.4 Progress: VProgressBar and VMeter blocks, usage, key props.
- [x] 1.5 Icons: VIcon blocks, usage, key props.
- [x] 1.6 Registry: Display pages point at the new templates only; remove `vtag`, `vchip`,
  `vavatar`, `vstat`, `vprogressbar` from `DOCS_SECTIONS` and their legacy demo files; remove
  ICON, METER and DATE from `pages/pending.ts`. Verify: no unreferenced demo file; every case a
  legacy demo showed is in a new block.

## 2. Check

- [x] 2.1 Lint and `vue-tsc` on the dashboard.
- [x] 2.2 Browser: every Display page at 390 and 1440 in both themes; no horizontal overflow, no
  demo errors, no "coming" note.
