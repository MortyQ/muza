import { VCopyButton } from "@muzakit/ui";

import type { DocsTemplate } from "../../types";
import { defineKeyProps } from "../../utils/defineKeyProps";

export const COPY_BUTTON_TEMPLATES: DocsTemplate[] = [
  {
    component: "VCopyButton",
    purpose: "A small icon button that copies a value to the clipboard and confirms it.",
    importLine: "import { VCopyButton } from \"@muzakit/ui\";",
    variants: () => import("../../demos/actions/copy-button/VCopyButtonVariants.vue"),
    usage: {
      use: [
        "Next to an identifier a reader pastes elsewhere: an order id, an ASIN, a link.",
        "Name what is copied with `label`; it becomes the tooltip and the accessible name.",
      ],
      instead: [
        { when: "The copy is a primary step of a flow and needs a visible label", use: "VButton" },
      ],
    },
    props: defineKeyProps(VCopyButton, [
      { name: "value", type: "string", description: "The text written to the clipboard." },
      { name: "label", type: "string", default: "\"value\"", description: "What is being copied: \"Copy <label>\" in the tooltip and aria-label." },
      { name: "size", type: "number", default: "16", description: "The icon size in px." },
    ]),
  },
];
