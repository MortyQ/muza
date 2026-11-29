import { VCheckbox, VSegmentedControl, VSwitch } from "@muzakit/ui";

import type { DocsTemplate } from "../../types";
import { defineKeyProps } from "../../utils/defineKeyProps";

export const TOGGLES_TEMPLATES: DocsTemplate[] = [
  {
    component: "VSwitch",
    purpose: "An on or off setting that takes effect as soon as it is flipped.",
    importLine: "import { VSwitch } from \"@muzakit/ui\";",
    variants: () => import("../../demos/form-controls/toggles/VSwitchVariants.vue"),
    states: () => import("../../demos/form-controls/toggles/VSwitchStates.vue"),
    usage: {
      use: [
        "A setting is on or off and the change applies at once: sync, notifications, visibility.",
        "The on state takes the accent.",
      ],
      instead: [
        { when: "The choice is part of a form that is submitted later", use: "VCheckbox" },
        { when: "One of several options is chosen", use: "VSegmentedControl" },
      ],
    },
    props: defineKeyProps(VSwitch, [
      { name: "modelValue", type: "boolean", default: "false", description: "On or off, through `v-model`." },
      { name: "trueLabel", type: "string", description: "The label while on." },
      { name: "falseLabel", type: "string", description: "The label while off." },
      { name: "trueIcon", type: "string", description: "An icon on the thumb while on." },
      { name: "falseIcon", type: "string", description: "An icon on the thumb while off." },
      { name: "color", type: "string", description: "A CSS colour for the on track, instead of the accent." },
      { name: "disabled", type: "boolean", default: "false", description: "Dims the switch and blocks input." },
    ]),
  },
  {
    component: "VCheckbox",
    purpose: "A box that is ticked or not, alone or as a group sharing one array.",
    importLine: "import { VCheckbox } from \"@muzakit/ui\";",
    variants: () => import("../../demos/form-controls/toggles/VCheckboxVariants.vue"),
    states: () => import("../../demos/form-controls/toggles/VCheckboxStates.vue"),
    usage: {
      use: [
        "A choice is confirmed with the form, or any number of options may be ticked.",
        "A parent box over a group shows `indeterminate` when only some children are ticked.",
      ],
      instead: [
        { when: "The setting applies the moment it changes", use: "VSwitch" },
        { when: "Exactly one option is chosen", use: "VSegmentedControl" },
      ],
    },
    props: defineKeyProps(VCheckbox, [
      { name: "modelValue", type: "boolean | (string | number | boolean)[]", description: "A boolean, or the array of ticked values, through `v-model`." },
      { name: "label", type: "string", default: "\"\"", description: "The text beside the box. The `label` slot replaces it." },
      { name: "value", type: "string | number | boolean", description: "What this box adds to an array model." },
      { name: "indeterminate", type: "boolean", default: "false", description: "Shows the dash for a partly ticked group." },
      { name: "disabled", type: "boolean", default: "false", description: "Dims the box and blocks input." },
    ]),
  },
  {
    component: "VSegmentedControl",
    purpose: "A row of mutually exclusive options with a sliding selection.",
    importLine: "import { VSegmentedControl } from \"@muzakit/ui\";",
    variants: () => import("../../demos/form-controls/toggles/VSegmentedControlVariants.vue"),
    sizes: () => import("../../demos/form-controls/toggles/VSegmentedControlSizes.vue"),
    states: () => import("../../demos/form-controls/toggles/VSegmentedControlStates.vue"),
    usage: {
      use: [
        "The question is which one, from a short list that should stay visible: a period, a view.",
        "The selected segment is a current state, so it takes the accent.",
        "Use `wrap` where the height may change, such as in a popover or a form.",
      ],
      instead: [
        { when: "Each cell is a separate action and nothing is selected", use: "VButtonGroup" },
        { when: "The list is long", use: "VSelect" },
        { when: "The options switch a view of content", use: "VTab" },
      ],
    },
    props: defineKeyProps(VSegmentedControl, [
      { name: "modelValue", type: "string | number", description: "The selected value, through `v-model`." },
      { name: "options", type: "SegmentOption[]", description: "The segments: label, value, and optionally icon, disabled and tooltip." },
      { name: "size", type: "\"sm\" | \"md\" | \"lg\"", description: "28, 32 or 40px. Unset is 30px." },
      { name: "fullWidth", type: "boolean", default: "false", description: "Stretches the control to its container." },
      { name: "wrap", type: "boolean", default: "false", description: "Lets segments flow onto new rows instead of overflowing." },
      { name: "loading", type: "boolean", default: "false", description: "A selection is being saved: blocks input and spins the selected segment." },
      { name: "disabled", type: "boolean", default: "false", description: "Dims the control and blocks input." },
    ]),
  },
];
