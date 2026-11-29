import { VListEditor } from "@muzakit/ui";

import type { DocsTemplate } from "../../types";
import { defineKeyProps } from "../../utils/defineKeyProps";

export const LIST_EDITOR_TEMPLATES: DocsTemplate[] = [
  {
    component: "VListEditor",
    purpose: "An editable list of rows, filled by hand or by pasting many at once.",
    importLine: "import { VListEditor } from \"@muzakit/ui\";",
    variants: () => import("../../demos/form-controls/list-editor/VListEditorVariants.vue"),
    states: () => import("../../demos/form-controls/list-editor/VListEditorStates.vue"),
    usage: {
      use: [
        "A form field is a list the reader writes: wins, risks, notes.",
        "Both modes are offered by default; pass one `modes` value to lock to it.",
        "Show a problem with the list through `validation`, and one with a row through `itemError`.",
      ],
      instead: [
        { when: "The reader enters identifiers to search or filter by", use: "VBulkInput" },
        { when: "The value is one line of text", use: "VInput" },
      ],
    },
    props: defineKeyProps(VListEditor, [
      { name: "modelValue", type: "ListEditorItem[]", description: "The rows, through `v-model`. Required." },
      { name: "label", type: "string", description: "The section heading." },
      { name: "itemLabel", type: "string", default: "\"Item\"", description: "Drives the numbered placeholders and the add button." },
      { name: "placeholder", type: "string", description: "The placeholder of the first, empty row." },
      { name: "marker", type: "\"primary\" | \"success\" | \"warning\" | \"danger\" | \"info\"", description: "The bullet tone. None is drawn when omitted." },
      { name: "modes", type: "\"manual\" | \"bulk\" | \"both\"", default: "\"both\"", description: "Which input modes are offered." },
      { name: "maxItems", type: "number", description: "The most rows; the add button is disabled at the limit." },
      { name: "maxLength", type: "number", description: "The longest text of a row." },
      { name: "validation", type: "FieldValidation", description: "A list-level error, such as at least one item." },
      { name: "itemError", type: "(item, index) => string | null", description: "A row-level error, looked up by item." },
    ]),
  },
];
