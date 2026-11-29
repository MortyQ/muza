import { VCollapse, VThemeSwitcher, VToaster } from "@muzakit/ui";

import type { DocsTemplate } from "../types";
import { defineKeyProps } from "../utils/defineKeyProps";

// Components that had no demo before the guide was regrouped, on pages of families that are not
// yet written to the template: a header, the "coming" note and the key props.

export const TOAST_TEMPLATES: DocsTemplate[] = [
  {
    component: "VToaster",
    purpose: "The container that shows toasts raised with the `useToast` composable.",
    importLine: "import { VToaster, useToast } from \"@muzakit/ui\";",
    coming: true,
    props: defineKeyProps(VToaster, []),
  },
];

export const COLLAPSE_TEMPLATES: DocsTemplate[] = [
  {
    component: "VCollapse",
    purpose: "An animated container that grows from no height to its content, with no header of its own.",
    importLine: "import { VCollapse } from \"@muzakit/ui\";",
    coming: true,
    props: defineKeyProps(VCollapse, [
      { name: "modelValue", type: "boolean", default: "false", description: "Whether the content is shown, through `v-model`." },
      { name: "duration", type: "number", default: "150", description: "The transition in ms." },
      { name: "unmount", type: "boolean", default: "false", description: "Removes the content from the DOM while collapsed." },
    ]),
  },
];

export const THEME_SWITCHER_TEMPLATES: DocsTemplate[] = [
  {
    component: "VThemeSwitcher",
    purpose: "A control that switches the colour theme, as a cycling icon, a segmented strip or a toggle.",
    importLine: "import { VThemeSwitcher } from \"@muzakit/ui\";",
    coming: true,
    props: defineKeyProps(VThemeSwitcher, [
      { name: "modelValue", type: "string", description: "The current theme value, through `v-model`. Required." },
      { name: "themes", type: "ThemeOption[]", description: "The options: value, label and an optional icon." },
      { name: "variant", type: "\"cycle\" | \"segment\" | \"toggle\"", default: "\"cycle\"", description: "How the options are shown." },
      { name: "size", type: "\"sm\" | \"md\" | \"lg\"", description: "28, 32 or 40px. Unset is 30px." },
      { name: "vertical", type: "boolean", default: "false", description: "Stacks the toggle's options for a collapsed sidebar." },
    ]),
  },
];
