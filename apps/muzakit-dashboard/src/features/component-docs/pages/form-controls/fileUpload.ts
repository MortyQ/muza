import { DragNDrop, VFileUpload } from "@muzakit/ui";

import type { DocsTemplate } from "../../types";
import { defineKeyProps } from "../../utils/defineKeyProps";

export const FILE_UPLOAD_TEMPLATES: DocsTemplate[] = [
  {
    component: "VFileUpload",
    purpose: "A drop zone and file picker that keeps its selection in a model, with a size limit.",
    importLine: "import { VFileUpload } from \"@muzakit/ui\";",
    variants: () => import("../../demos/form-controls/file-upload/VFileUploadVariants.vue"),
    states: () => import("../../demos/form-controls/file-upload/VFileUploadStates.vue"),
    usage: {
      use: [
        "A form takes one or several files and the page decides when to send them.",
        "A drop target inside a tight space uses `variant=\"compact\"`.",
        "Handle `error` to tell the reader a file was over `maxSize`.",
      ],
      instead: [
        { when: "A larger drop area with a file list and a submit button is wanted", use: "DragNDrop" },
        { when: "Files that are already uploaded are shown", use: "VFileCard" },
      ],
    },
    props: defineKeyProps(VFileUpload, [
      { name: "modelValue", type: "File[]", description: "The held files, through `v-model`." },
      { name: "accept", type: "string", default: "\"*\"", description: "Accepted types, like the native input." },
      { name: "multiple", type: "boolean", default: "false", description: "Allows several files, added to the list." },
      { name: "maxSize", type: "number", description: "The largest file in bytes; a bigger one is refused." },
      { name: "variant", type: "\"default\" | \"compact\"", default: "\"default\"", description: "The size of the drop zone." },
      { name: "subLabel", type: "string", default: "\"SVG, PNG, JPG or GIF\"", description: "The hint under the call to action." },
      { name: "showList", type: "boolean", default: "true", description: "Lists the held files under the zone." },
      { name: "immediate", type: "boolean", default: "false", description: "Emits the selection at once instead of keeping a list." },
      { name: "loading", type: "boolean", default: "false", description: "Blocks input while an upload runs." },
      { name: "disabled", type: "boolean", default: "false", description: "Blocks input." },
    ]),
  },
  {
    component: "DragNDrop",
    purpose: "A drop area with a file list, limits on type, size and count, and an optional submit button.",
    importLine: "import { DragNDrop } from \"@muzakit/ui\";",
    variants: () => import("../../demos/form-controls/file-upload/DragNDropVariants.vue"),
    states: () => import("../../demos/form-controls/file-upload/DragNDropStates.vue"),
    usage: {
      use: [
        "A reader attaches several files and reviews the list before sending.",
        "Set `accept`, `maxSize` and `maxFiles` so the limits are stated up front.",
      ],
      instead: [
        { when: "The files live in a model the form owns", use: "VFileUpload" },
      ],
    },
    props: defineKeyProps(DragNDrop, [
      { name: "accept", type: "string", default: "\"\"", description: "Accepted types, such as \"image/*,.pdf\"." },
      { name: "multiple", type: "boolean", default: "false", description: "Allows several files." },
      { name: "maxSize", type: "number", default: "10 MB", description: "The largest file in bytes." },
      { name: "maxFiles", type: "number", default: "10", description: "The most files, in multiple mode." },
      { name: "button", type: "boolean", default: "false", description: "Adds a submit button under the file list." },
      { name: "loading", type: "boolean", default: "false", description: "Blocks input while an upload runs." },
      { name: "disabled", type: "boolean", default: "false", description: "Blocks input." },
    ]),
  },
];
