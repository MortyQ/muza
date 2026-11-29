import { VChip, VTag } from "@muzakit/ui";

import type { DocsTemplate } from "../../types";
import { defineKeyProps } from "../../utils/defineKeyProps";

export const TAGS_CHIPS_TEMPLATES: DocsTemplate[] = [
  {
    component: "VTag",
    purpose: "A status or category label: solid, soft, outline or ghost, in any design-system colour.",
    importLine: "import { VTag } from \"@muzakit/ui\";",
    variants: () => import("../../demos/display/tags-chips/VTagVariants.vue"),
    sizes: () => import("../../demos/display/tags-chips/VTagSizes.vue"),
    usage: {
      use: [
        "A row or card needs a status or a category the reader scans: active, failed, new.",
        "The colour carries the meaning, so keep it to the status set and say the state in the label too.",
        "A tone outside the set comes from `customColor`, which names a design-system token.",
      ],
      instead: [
        { when: "The reader selects it, or removes it, or it toggles a filter", use: "VChip" },
        { when: "A count or short value sits on another element", use: "VChip with a badge" },
      ],
    },
    props: defineKeyProps(VTag, [
      { name: "label", type: "string", default: "\"\"", description: "The text." },
      { name: "variant", type: "\"solid\" | \"soft\" | \"outline\" | \"ghost\"", default: "\"soft\"", description: "The look." },
      { name: "color", type: "\"primary\" | \"success\" | \"warning\" | \"danger\" | \"info\" | \"neutral\"", default: "\"neutral\"", description: "The tone." },
      { name: "size", type: "\"xs\" | \"sm\" | \"md\" | \"lg\"", default: "\"sm\"", description: "The size." },
      { name: "icon", type: "string", description: "A lucide icon name." },
      { name: "iconPosition", type: "\"left\" | \"right\"", default: "\"left\"", description: "Which side of the label the icon sits on." },
      { name: "rounded", type: "boolean", default: "false", description: "A pill shape instead of the small radius." },
      { name: "customColor", type: "string", description: "A custom property name, such as \"--ui-info\". Takes precedence over `color`." },
    ]),
  },
  {
    component: "VChip",
    purpose: "A compact label that can be selected, singly or in a group, closed, or carry a badge.",
    importLine: "import { VChip } from \"@muzakit/ui\";",
    variants: () => import("../../demos/display/tags-chips/VChipVariants.vue"),
    sizes: () => import("../../demos/display/tags-chips/VChipSizes.vue"),
    states: () => import("../../demos/display/tags-chips/VChipStates.vue"),
    usage: {
      use: [
        "The reader picks one or several from a short list: a category, a filter, a tag.",
        "Bind `v-model` with a `value` on each chip; add `multiple` for an array.",
        "`closable` and the `close` event suit a chip the reader can remove.",
      ],
      instead: [
        { when: "The label only reports a state and nothing is clickable", use: "VTag" },
        { when: "Exactly one option is always selected", use: "VSegmentedControl" },
        { when: "The list is long or searchable", use: "VSelect" },
      ],
    },
    props: defineKeyProps(VChip, [
      { name: "label", type: "string", default: "\"\"", description: "The text." },
      { name: "variant", type: "\"filled\" | \"outlined\" | \"soft\"", default: "\"soft\"", description: "The look." },
      { name: "color", type: "\"default\" | \"primary\" | \"success\" | \"warning\" | \"danger\" | \"info\" | \"neutral\"", default: "\"default\"", description: "The tone. `default` stays neutral until selected." },
      { name: "selectedColor", type: "Exclude<ChipColor, \"default\">", default: "\"primary\"", description: "The tone while selected. Used only when `color` is `default`." },
      { name: "size", type: "\"sm\" | \"md\" | \"lg\"", default: "\"md\"", description: "The size." },
      { name: "icon", type: "string", description: "A lucide icon name." },
      { name: "closable", type: "boolean", default: "false", description: "Shows a close button and emits `close`." },
      { name: "active", type: "boolean", default: "false", description: "The selected look, for a chip not bound with `v-model`." },
      { name: "disabled", type: "boolean", default: "false", description: "Dims the chip and blocks input." },
      { name: "badge", type: "string", description: "A small tag after the label." },
      { name: "badgeColor", type: "TagColor", default: "\"primary\"", description: "The badge's colour." },
      { name: "value", type: "VModelValue", description: "This chip's identity within a `v-model` group." },
      { name: "multiple", type: "boolean", default: "false", description: "Treats the model as an array of selected values." },
      { name: "valueComparator", type: "ValueComparator", description: "Compares values that are not primitives." },
    ]),
  },
];
