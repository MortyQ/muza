## Why

The guide was built by moving the old demos into the library's folders. A reader looking for "a
switch" has to know it lives in `inputs/`, several components (VButton, VSwitch, VCheckbox,
VToaster, VIcon, VMeter, VComposer, VCollapse, VDate, VButtonGroup, VThemeSwitcher) have no page
at all, and each section shows whatever was once needed to check it rather than its variants,
sizes and states. It is a catalogue of examples, not a guide.

## What Changes

- **Families by intent replace folder categories.** Components → family → page:
  - Actions: Buttons, Copy button, Action menu
  - Form controls: Text input, Select, Date picker, Toggles, Bulk input, File upload, List editor
  - Display: Tags & chips, Avatar, Stats & counts, Progress, Icons
  - Feedback: Loaders, Empty state, Notices, Toasts, Stepper
  - Containers: Card, Accordion, Tabs, Scroll panel, Side dock
  - Overlays: Modal, Drawer, Lightbox, Popover & tooltip, Unsaved changes
  - Navigation: Sidebar, Workspace context
  - Data: Table (Structure, Selection, Data, Layout), Bulk action bar, File card
  Every page is `/components/<family>/<page>`. The old `/components/<category>` and
  `/components/table/*` URLs redirect.
- **One page template for every component page:** header (name, one-line purpose, import line),
  Variants, Sizes, States, Usage (when to use / when not), Key props. A block a component has no
  content for is left out, never shown empty.
- **Key props are type-checked:** each listed prop name is checked against the component's own
  props at build time, so a renamed prop breaks `vue-tsc` instead of the docs silently drifting.
- **This change fills two families to the template as the reference:** Actions and Form
  controls (including the missing VButton, VButtonGroup, VSwitch, VCheckbox pages). Every other
  family gets its pages with the existing demos moved under the new names and a "Variants, sizes
  and states coming" note, so nothing is lost while the rest are written one family per change.

Not in this change: the other six families to the template, the Home "Patterns" page, a
Foundations group.

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `dashboard-component-docs`: navigation by family, the component page template, type-checked
  key props.

## Impact

`apps/muzakit-dashboard` only: `features/component-docs` (types, registry, new template
components, demos regrouped), `app/routes/paths/docsRoutes.ts`. No change to `@muzakit/ui`.
