import { VIcon } from "@muzakit/ui";

import type { DocsTemplate } from "../../types";
import { defineKeyProps } from "../../utils/defineKeyProps";

export const ICONS_TEMPLATES: DocsTemplate[] = [
  {
    component: "VIcon",
    purpose: "A lucide icon by name, sized and tinted from its surroundings.",
    importLine: "import { VIcon } from \"@muzakit/ui\";",
    variants: () => import("../../demos/display/icons/VIconVariants.vue"),
    sizes: () => import("../../demos/display/icons/VIconSizes.vue"),
    states: () => import("../../demos/display/icons/VIconStates.vue"),
    usage: {
      use: [
        "A glyph accompanies text or stands as an icon-only control's face.",
        "Lucide is the only icon set, named `lucide:<name>`.",
        "Tone it by setting the colour on the parent; `color` is for the exception.",
      ],
      instead: [
        { when: "The icon is the face of a clickable action", use: "VButton with `icon`" },
        { when: "The mark stands for a person or an entity", use: "VAvatar" },
        { when: "The icon only says a request is in flight", use: "the `loading` prop of the control" },
      ],
    },
    props: defineKeyProps(VIcon, [
      { name: "icon", type: "string", default: "\"\"", description: "A lucide icon name, such as \"lucide:copy\"." },
      { name: "size", type: "string | number", default: "16", description: "The size in px." },
      { name: "color", type: "string", description: "Any CSS colour value. Omitted, the icon inherits the text colour." },
      { name: "loading", type: "boolean", default: "false", description: "Swaps the icon for a spinning loader." },
    ]),
  },
];
