import { VActionMenu } from "@muzakit/ui";

import type { DocsTemplate } from "../../types";
import { defineKeyProps } from "../../utils/defineKeyProps";

export const ACTION_MENU_TEMPLATES: DocsTemplate[] = [
  {
    component: "VActionMenu",
    purpose: "A keyboard-navigable menu of actions behind an ellipsis button.",
    importLine: "import { VActionMenu } from \"@muzakit/ui\";",
    variants: () => import("../../demos/actions/action-menu/VActionMenuVariants.vue"),
    usage: {
      use: [
        "A row or card has several secondary actions that would crowd it as buttons.",
        "Mark a destructive item `danger` and an informational line `ghost`.",
        "Arrow keys move through the items, Home and End jump, and Tab closes the menu.",
      ],
      instead: [
        { when: "One or two actions can stay visible", use: "VButton" },
        { when: "The panel holds more than a list of actions", use: "VFloating" },
        { when: "Actions apply to a table selection", use: "VBulkActionBar" },
      ],
    },
    props: defineKeyProps(VActionMenu, [
      { name: "items", type: "ActionMenuItem[]", description: "The entries: label, icon, optional variant and onSelect." },
      { name: "label", type: "string", default: "\"More actions\"", description: "The accessible name of the trigger and the menu." },
      {
        name: "placement",
        type: "\"bottom-left\" | \"bottom-right\" | \"top-left\" | \"top-right\"",
        default: "\"top-right\"",
        description: "Where the menu opens relative to its trigger.",
      },
    ]),
  },
];
