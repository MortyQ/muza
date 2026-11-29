import { VBulkInput } from "@muzakit/ui";

import type { DocsTemplate } from "../../types";
import { defineKeyProps } from "../../utils/defineKeyProps";

export const BULK_INPUT_TEMPLATES: DocsTemplate[] = [
  {
    component: "VBulkInput",
    purpose: "A field that takes one identifier or a pasted list of them.",
    importLine: "import { VBulkInput } from \"@muzakit/ui\";",
    variants: () => import("../../demos/form-controls/bulk-input/VBulkInputVariants.vue"),
    states: () => import("../../demos/form-controls/bulk-input/VBulkInputStates.vue"),
    usage: {
      use: [
        "A filter or search takes a SKU, an ASIN or an order id, and often a whole list copied from a sheet.",
        "The model is always an array: empty, one typed value, or a list of two or more.",
      ],
      instead: [
        { when: "The value is one piece of free text", use: "VInput" },
        { when: "The list is built and edited item by item in a form", use: "VListEditor" },
      ],
    },
    props: defineKeyProps(VBulkInput, [
      { name: "modelValue", type: "string[]", description: "The items, through `v-model`. Required." },
      { name: "name", type: "string", default: "\"\"", description: "The floating label of the single-value field." },
      { name: "placeholder", type: "string", default: "\"\"", description: "The placeholder of the field." },
      { name: "icon", type: "string", description: "A leading icon for the field and the chip." },
      { name: "chipLabel", type: "string", default: "\"Items\"", description: "The chip text before the count." },
      { name: "listTitle", type: "string", description: "The list editor's title. Defaults to `chipLabel`." },
      { name: "separators", type: "string[]", description: "The characters that split text into items. Defaults to new line, comma, semicolon and tab." },
      { name: "debounce", type: "boolean | number", default: "false", description: "Delays committing typed text: `true` is 800 ms, a number is the delay." },
      { name: "disabled", type: "boolean", default: "false", description: "Locks the field and the list button." },
    ]),
  },
];
