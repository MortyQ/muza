import { VCollapse, VDate, VIcon, VMeter, VThemeSwitcher, VToaster } from "@muzakit/ui";

import type { DocsTemplate } from "../types";
import { defineKeyProps } from "../utils/defineKeyProps";

// Components that had no demo before the guide was regrouped, on pages of families that are not
// yet written to the template: a header, the "coming" note and the key props.

export const ICON_TEMPLATES: DocsTemplate[] = [
  {
    component: "VIcon",
    purpose: "A lucide icon by name, sized and tinted from its surroundings.",
    importLine: "import { VIcon } from \"@muzakit/ui\";",
    coming: true,
    props: defineKeyProps(VIcon, [
      { name: "icon", type: "string", default: "\"\"", description: "A lucide icon name, such as \"lucide:copy\"." },
      { name: "size", type: "string | number", default: "16", description: "The size in px." },
      { name: "color", type: "string", description: "Any CSS colour value. Omitted, the icon inherits the text colour." },
      { name: "loading", type: "boolean", default: "false", description: "Swaps the icon for a spinning loader." },
    ]),
  },
];

export const TOAST_TEMPLATES: DocsTemplate[] = [
  {
    component: "VToaster",
    purpose: "The container that shows toasts raised with the `useToast` composable.",
    importLine: "import { VToaster, useToast } from \"@muzakit/ui\";",
    coming: true,
    props: defineKeyProps(VToaster, []),
  },
];

export const METER_TEMPLATES: DocsTemplate[] = [
  {
    component: "VMeter",
    purpose: "A measurement read against a threshold: a floor to reach or a ceiling to stay under.",
    importLine: "import { VMeter } from \"@muzakit/ui\";",
    coming: true,
    props: defineKeyProps(VMeter, [
      { name: "value", type: "number | null", description: "The measurement. `null` means it could not be measured." },
      { name: "max", type: "number", description: "The threshold the value is read against." },
      { name: "goal", type: "\"reach\" | \"stay-under\"", default: "\"reach\"", description: "Which side of the threshold is the good one." },
      { name: "label", type: "string", description: "The text beside the bar. Defaults to \"value / max\"." },
      { name: "hint", type: "string", description: "A tooltip on the label." },
      { name: "pending", type: "boolean", default: "false", description: "A measurement is in flight." },
      { name: "size", type: "\"sm\" | \"md\"", default: "\"sm\"", description: "The bar's size." },
    ]),
  },
];

export const DATE_TEMPLATES: DocsTemplate[] = [
  {
    component: "VDate",
    purpose: "A timestamp in the reader's own zone, with the UTC original on hover.",
    importLine: "import { VDate } from \"@muzakit/ui\";",
    coming: true,
    props: defineKeyProps(VDate, [
      { name: "value", type: "string | null", default: "null", description: "An ISO 8601 string. `null` shows an em dash." },
      { name: "format", type: "string", default: "\"MM/dd/yyyy, h:mm a\"", description: "A luxon format string." },
    ]),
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
