import { VSelect } from "@muzakit/ui";

import type { DocsTemplate } from "../../types";
import { defineKeyProps } from "../../utils/defineKeyProps";

export const SELECT_TEMPLATES: DocsTemplate[] = [
  {
    component: "VSelect",
    purpose: "A dropdown for choosing one or several options, with search and disabled entries.",
    importLine: "import { VSelect } from \"@muzakit/ui\";",
    variants: () => import("../../demos/form-controls/select/VSelectVariants.vue"),
    states: () => import("../../demos/form-controls/select/VSelectStates.vue"),
    usage: {
      use: [
        "The value comes from a list too long for buttons: marketplaces, brands, statuses.",
        "Choose several with `multiple`; turn search off for a short list with `searchable`.",
        "Pass `name` for the floating label. A required select needs `required`, as it has no validation prop.",
      ],
      instead: [
        { when: "There are two to five options and all should stay visible", use: "VSegmentedControl" },
        { when: "The value is free text", use: "VInput" },
        { when: "Filters narrow a list and the active ones show as chips", use: "VFilterPopover" },
      ],
    },
    props: defineKeyProps(VSelect, [
      { name: "modelValue", type: "SelectOption | SelectOption[] | null", default: "null", description: "The selected option, or an array with `multiple`." },
      { name: "options", type: "SelectOption[]", default: "[]", description: "The choices: label, value, and `$isDisabled` to list one that cannot be picked." },
      { name: "name", type: "string", default: "\"\"", description: "The floating label, also the accessible name." },
      { name: "multiple", type: "boolean", default: "false", description: "Allows several selections, shown as tags." },
      { name: "searchable", type: "boolean", default: "true", description: "Lets the reader filter the list by typing." },
      { name: "required", type: "boolean", description: "Draws the required marker and sets `aria-required`." },
      { name: "disabled", type: "boolean", default: "false", description: "Blocks opening the list." },
      { name: "loading", type: "boolean", default: "false", description: "Shows a spinner while options load." },
      { name: "placeholder", type: "string", default: "\"Select option\"", description: "Shown while the label is not floating." },
      { name: "noResultsText", type: "string", default: "\"No results found\"", description: "The empty-list message." },
      { name: "teleportToBody", type: "boolean", default: "true", description: "Opens the list in a layer over the page so nothing clips it." },
    ]),
  },
];
