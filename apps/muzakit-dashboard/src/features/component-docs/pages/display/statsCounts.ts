import { VCount, VDate, VSkeleton, VStat } from "@muzakit/ui";

import type { DocsTemplate } from "../../types";
import { defineKeyProps } from "../../utils/defineKeyProps";

export const STATS_COUNTS_TEMPLATES: DocsTemplate[] = [
  {
    component: "VStat",
    purpose: "The one headline figure a block leads with: label, figure, an optional chip and hint.",
    importLine: "import { VStat } from \"@muzakit/ui\";",
    variants: () => import("../../demos/display/stats-counts/VStatVariants.vue"),
    sizes: () => import("../../demos/display/stats-counts/VStatSizes.vue"),
    states: () => import("../../demos/display/stats-counts/VStatStates.vue"),
    usage: {
      use: [
        "A block has one number the reader came for: revenue, orders, failures.",
        "Pass the figure already formatted; currency and locale are yours.",
        "One per block. Two headline figures compete, and the block no longer says which one it is about.",
      ],
      instead: [
        { when: "Only the figure is needed, in running content, and it should roll when it changes", use: "VCount" },
        { when: "The figure is a reading against a limit", use: "VMeter" },
      ],
    },
    props: defineKeyProps(VStat, [
      { name: "label", type: "string", description: "The line above the figure. Required." },
      { name: "value", type: "string", default: "\"\"", description: "The formatted figure. The default slot replaces it, for a `VCount`." },
      { name: "hint", type: "string", description: "A line under the figure." },
      { name: "size", type: "\"md\" | \"lg\"", default: "\"md\"", description: "The figure's size." },
      { name: "tone", type: "\"default\" | \"danger\"", default: "\"default\"", description: "`danger` only when the figure itself is the problem." },
    ]),
  },
  {
    component: "VCount",
    purpose: "A formatted figure that rolls to its new value instead of jumping.",
    importLine: "import { VCount } from \"@muzakit/ui\";",
    variants: () => import("../../demos/display/stats-counts/VCountVariants.vue"),
    usage: {
      use: [
        "A figure changes while the reader is looking: a live total, a count after a refresh.",
        "Pass the string you formatted; VCount never formats a number itself.",
        "Put it in the default slot of a VStat for a headline figure.",
      ],
      instead: [
        { when: "The figure comes with a label, a chip and a hint", use: "VStat" },
        { when: "The figure is a moment, not a quantity", use: "VDate" },
      ],
    },
    props: defineKeyProps(VCount, [
      { name: "value", type: "string", description: "The formatted figure, such as \"$12,400.00\". Required." },
    ]),
  },
  {
    component: "VSkeleton",
    purpose: "A placeholder at the geometry of the content it stands in for: a line, a disc or a block.",
    importLine: "import { VSkeleton } from \"@muzakit/ui\";",
    variants: () => import("../../demos/display/stats-counts/VSkeletonVariants.vue"),
    usage: {
      use: [
        "The shape of what is coming is known, and the layout must not move when it arrives.",
        "Give the loading region `role=\"status\"` and a label; the bars themselves are decorative.",
        "A `line` takes the line box of a type step, so match `size` to the text it replaces.",
      ],
      instead: [
        { when: "The wait has no shape to mimic: a button, a whole panel", use: "VLoader" },
        { when: "A table is loading", use: "VTable's own `loading`" },
      ],
    },
    props: defineKeyProps(VSkeleton, [
      { name: "shape", type: "\"line\" | \"disc\" | \"block\"", default: "\"line\"", description: "The shape." },
      { name: "size", type: "\"xs\" | \"sm\" | \"base\" | \"lg\" | \"xl\" | \"2xl\" | \"3xl\"", default: "\"base\"", description: "The type step whose line box a line takes. Ignored by disc and block." },
      { name: "width", type: "string", description: "Any CSS length. A line fills its container without one." },
      { name: "height", type: "string", description: "Any CSS length. `block` only." },
    ]),
  },
  {
    component: "VDate",
    purpose: "A timestamp in the reader's own zone, with the UTC original on hover.",
    importLine: "import { VDate } from \"@muzakit/ui\";",
    variants: () => import("../../demos/display/stats-counts/VDateVariants.vue"),
    states: () => import("../../demos/display/stats-counts/VDateStates.vue"),
    usage: {
      use: [
        "The value is a moment: an event, a sync, a last-seen time, as an ISO 8601 string.",
        "In a table cell, so the same moment reads the same everywhere.",
        "Hovering shows the UTC time, which settles a date that looks a day off.",
      ],
      instead: [
        { when: "The reader picks a date or a range", use: "VDatepicker" },
        { when: "It is a calendar date with no time or zone", use: "formatDate from @muzakit/utils" },
      ],
    },
    props: defineKeyProps(VDate, [
      { name: "value", type: "string | null", default: "null", description: "An ISO 8601 string. `null` shows an em dash." },
      { name: "format", type: "string", default: "\"MM/dd/yyyy, h:mm a\"", description: "A luxon format string." },
    ]),
  },
];
