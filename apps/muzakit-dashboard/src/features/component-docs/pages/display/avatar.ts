import { VAvatar } from "@muzakit/ui";

import type { DocsTemplate } from "../../types";
import { defineKeyProps } from "../../utils/defineKeyProps";

export const AVATAR_TEMPLATES: DocsTemplate[] = [
  {
    component: "VAvatar",
    purpose: "A person or entity as initials or a picture, with an optional online dot.",
    importLine: "import { VAvatar } from \"@muzakit/ui\";",
    variants: () => import("../../demos/display/avatar/VAvatarVariants.vue"),
    sizes: () => import("../../demos/display/avatar/VAvatarSizes.vue"),
    usage: {
      use: [
        "A row, a comment or a header says who: a member, an owner, a workspace.",
        "Pass `name` even with a picture; it is the fallback when the picture fails to load.",
        "In a list where neighbouring initials must differ, set `tone` yourself rather than rely on the name's hash.",
      ],
      instead: [
        { when: "The mark is an icon, not a person or an entity", use: "VIcon" },
        { when: "The label is a status or a category", use: "VTag" },
        { when: "The picture is a file with a name and a size", use: "VFileCard" },
      ],
    },
    props: defineKeyProps(VAvatar, [
      { name: "name", type: "string", default: "\"\"", description: "Gives the initials and, unless `tone` is set, the tone." },
      { name: "avatar", type: "string", description: "A picture URL. It replaces the initials." },
      { name: "size", type: "\"xs\" | \"sm\" | \"md\" | \"lg\" | \"xl\"", default: "\"md\"", description: "The size preset." },
      { name: "customSize", type: "number", description: "A size in px. It overrides the preset." },
      { name: "shape", type: "\"circle\" | \"square\"", default: "\"circle\"", description: "The outline." },
      { name: "online", type: "boolean", default: "false", description: "Shows the status dot." },
      { name: "alt", type: "string", default: "\"User avatar\"", description: "The picture's alt text." },
      { name: "tone", type: "number", description: "One of the 8 initials tones, instead of the hash of `name`." },
    ]),
  },
];
