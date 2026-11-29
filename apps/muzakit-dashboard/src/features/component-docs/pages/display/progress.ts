import { VMeter, VProgressBar } from "@muzakit/ui";

import type { DocsTemplate } from "../../types";
import { defineKeyProps } from "../../utils/defineKeyProps";

export const PROGRESS_TEMPLATES: DocsTemplate[] = [
  {
    component: "VProgressBar",
    purpose: "How far a task is along, always toward 100%, where done is the only good outcome.",
    importLine: "import { VProgressBar } from \"@muzakit/ui\";",
    variants: () => import("../../demos/display/progress/VProgressBarVariants.vue"),
    sizes: () => import("../../demos/display/progress/VProgressBarSizes.vue"),
    states: () => import("../../demos/display/progress/VProgressBarStates.vue"),
    usage: {
      use: [
        "A task has a start and an end and you know how far along it is: an upload, a sync, an import.",
        "Name the current stage with `step`.",
        "Percentages outside 0 to 100 are clamped, so pass the raw figure.",
      ],
      instead: [
        { when: "A measurement is read against a floor or a ceiling", use: "VMeter" },
        { when: "The progress cannot be measured", use: "VLoader" },
        { when: "The task has named stages the reader moves through", use: "VStepper" },
      ],
    },
    props: defineKeyProps(VProgressBar, [
      { name: "percentage", type: "number", description: "0 to 100. Values outside are clamped. Required." },
      { name: "step", type: "string | null", default: "null", description: "The current step or status text." },
      { name: "size", type: "\"sm\" | \"md\" | \"lg\"", default: "\"md\"", description: "The bar's thickness." },
      { name: "showPercentage", type: "boolean", default: "true", description: "Shows the rounded percentage." },
    ]),
  },
  {
    component: "VMeter",
    purpose: "A measurement read against a threshold: a floor to reach or a ceiling to stay under.",
    importLine: "import { VMeter } from \"@muzakit/ui\";",
    variants: () => import("../../demos/display/progress/VMeterVariants.vue"),
    sizes: () => import("../../demos/display/progress/VMeterSizes.vue"),
    states: () => import("../../demos/display/progress/VMeterStates.vue"),
    usage: {
      use: [
        "A value matters relative to a limit: tokens against a caching floor, spend against a budget, storage against a quota.",
        "Pick `reach` for a floor and `stay-under` for a ceiling; the icon says which side the value is on.",
        "Use `hint` to say why the threshold matters. `null` means it could not be measured, which is not zero.",
      ],
      instead: [
        { when: "A task is moving toward done", use: "VProgressBar" },
        { when: "It is a single headline figure", use: "VStat" },
      ],
    },
    props: defineKeyProps(VMeter, [
      { name: "value", type: "number | null", description: "The measurement. `null` means it could not be measured. Required." },
      { name: "max", type: "number", description: "The threshold the value is read against. Required." },
      { name: "goal", type: "\"reach\" | \"stay-under\"", default: "\"reach\"", description: "Which side of the threshold is the good one." },
      { name: "label", type: "string", description: "The text beside the bar. Defaults to \"value / max\"." },
      { name: "hint", type: "string", description: "A tooltip on the label." },
      { name: "pending", type: "boolean", default: "false", description: "A measurement is in flight." },
      { name: "size", type: "\"sm\" | \"md\"", default: "\"sm\"", description: "The bar's size." },
    ]),
  },
];
