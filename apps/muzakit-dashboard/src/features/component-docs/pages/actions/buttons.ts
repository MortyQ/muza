import { VButton, VButtonGroup } from "@muzakit/ui";

import type { DocsTemplate } from "../../types";
import { defineKeyProps } from "../../utils/defineKeyProps";

export const BUTTONS_TEMPLATES: DocsTemplate[] = [
  {
    component: "VButton",
    purpose: "The action a reader takes: a tonal or filled button, an icon button, or a link styled as one.",
    importLine: "import { VButton } from \"@muzakit/ui\";",
    variants: () => import("../../demos/actions/buttons/VButtonVariants.vue"),
    sizes: () => import("../../demos/actions/buttons/VButtonSizes.vue"),
    states: () => import("../../demos/actions/buttons/VButtonStates.vue"),
    usage: {
      use: [
        "A reader triggers something: save, send, open, delete.",
        "The one primary action of a view takes the accent, so use `primary` once per view.",
        "Secondary actions use neutral or secondary, and `negative` marks a destructive one.",
        "A text-weight action inside running content uses `link`, with `to` for a route.",
      ],
      instead: [
        { when: "The reader is choosing which one of several options", use: "VSegmentedControl" },
        { when: "Several separate actions belong in one attached track", use: "VButtonGroup" },
        { when: "A row has more actions than fit as buttons", use: "VActionMenu" },
        { when: "The action copies a value", use: "VCopyButton" },
      ],
    },
    props: defineKeyProps(VButton, [
      { name: "text", type: "string", default: "\"\"", description: "The label. The default slot replaces it." },
      {
        name: "variant",
        type: "\"primary\" | \"secondary\" | \"neutral\" | \"info\" | \"positive\" | \"warning\" | \"negative\" | \"link\" | \"default\"",
        default: "\"primary\"",
        description: "The look. `default` is an alias for `primary`.",
      },
      { name: "size", type: "\"sm\" | \"md\" | \"lg\"", description: "28, 32 or 40px. Unset is 30px." },
      { name: "icon", type: "string", description: "A lucide icon name. With no text it makes an icon-only button." },
      { name: "disabled", type: "boolean", default: "false", description: "Dims the button and blocks input." },
      { name: "loading", type: "boolean", default: "false", description: "Shows a spinner and blocks input without dimming." },
      { name: "type", type: "\"button\" | \"submit\" | \"reset\"", default: "\"button\"", description: "The native button type." },
      { name: "to", type: "RouteLocationRaw", description: "Renders a router link instead of a button." },
      { name: "replace", type: "boolean", default: "false", description: "With `to`, replaces the history entry instead of pushing one." },
    ]),
  },
  {
    component: "VButtonGroup",
    purpose: "Joins several VButtons into one attached track of separate actions.",
    importLine: "import { VButtonGroup } from \"@muzakit/ui\";",
    variants: () => import("../../demos/actions/buttons/VButtonGroupVariants.vue"),
    usage: {
      use: [
        "The answer is \"these are different things to do\", and they read better side by side.",
        "Always give it an `aria-label`, so the group has a name for a screen reader.",
        "Leave out a cell that is unavailable with `v-if`; a dimmed cell in a shared track reads as a rendering failure.",
        "Keep labels short: the track cannot wrap.",
      ],
      instead: [
        { when: "The reader is choosing which one, and one stays selected", use: "VSegmentedControl" },
        { when: "One action stands alone", use: "VButton" },
      ],
    },
    props: defineKeyProps(VButtonGroup, []),
  },
];
