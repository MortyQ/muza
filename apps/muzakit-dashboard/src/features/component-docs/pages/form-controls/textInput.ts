import { VComposer, VInput } from "@muzakit/ui";

import type { DocsTemplate } from "../../types";
import { defineKeyProps } from "../../utils/defineKeyProps";

export const TEXT_INPUT_TEMPLATES: DocsTemplate[] = [
  {
    component: "VInput",
    purpose: "A text field with a floating label, in text, password, search, number and textarea forms.",
    importLine: "import { VInput } from \"@muzakit/ui\";",
    variants: () => import("../../demos/form-controls/text-input/VInputVariants.vue"),
    sizes: () => import("../../demos/form-controls/text-input/VInputSizes.vue"),
    states: () => import("../../demos/form-controls/text-input/VInputStates.vue"),
    usage: {
      use: [
        "The reader types one value: a name, an email, a number, a few lines of notes.",
        "Give it a `name`: that is the floating label, and without it there is no required marker.",
        "Show a validation message with `validation` (Vuelidate-shaped) or `error` for a plain string.",
        "Put a button flush against it with `attachedEnd`.",
      ],
      instead: [
        { when: "The value comes from a fixed list", use: "VSelect" },
        { when: "The value is a date", use: "VDatepicker" },
        { when: "The reader enters one identifier or pastes many", use: "VBulkInput" },
        { when: "A longer reply or note is written and sent as a step", use: "VComposer" },
      ],
    },
    props: defineKeyProps(VInput, [
      { name: "modelValue", type: "string | number", description: "The value, through `v-model`." },
      { name: "name", type: "string", default: "\"\"", description: "The floating label and the required marker's anchor." },
      {
        name: "type",
        type: "\"text\" | \"password\" | \"email\" | \"number\" | \"search\" | \"tel\" | \"url\" | \"date\"",
        default: "\"text\"",
        description: "The native input type. A number field emits a number.",
      },
      { name: "size", type: "\"sm\" | \"md\" | \"lg\"", description: "28, 32 or 40px. Unset is 30px." },
      { name: "required", type: "boolean", description: "Draws the marker and sets `aria-required`. Inferred from a `required` rule on `validation`." },
      { name: "error", type: "string", description: "An error message set directly." },
      { name: "validation", type: "FieldValidation", description: "A Vuelidate-shaped object; its first error is shown." },
      { name: "helperText", type: "string", default: "\"\"", description: "A line under the field." },
      { name: "icon", type: "string", default: "\"\"", description: "A leading lucide icon." },
      { name: "textarea", type: "boolean", default: "false", description: "Renders a textarea. `rows` sets its height." },
      { name: "loading", type: "boolean", default: "false", description: "Shows a spinner in the leading slot." },
      { name: "disabled", type: "boolean", default: "false", description: "Dims the field and blocks input." },
      { name: "debounce", type: "boolean | number", default: "false", description: "Delays the model update: `true` is 800 ms, a number is the delay." },
      { name: "showClearButton", type: "boolean", default: "true", description: "The clear button shown while the field has a value." },
      { name: "attachedEnd", type: "boolean", default: "false", description: "Squares the end corners so a button sits flush." },
    ]),
  },
  {
    component: "VComposer",
    purpose: "A one-row call to action that opens into a text field and a send button.",
    importLine: "import { VComposer } from \"@muzakit/ui\";",
    variants: () => import("../../demos/form-controls/text-input/VComposerVariants.vue"),
    states: () => import("../../demos/form-controls/text-input/VComposerStates.vue"),
    usage: {
      use: [
        "A reply, note or message is written and sent in place, without leaving the page.",
        "The caller owns the request: pass its progress as `status` and handle `@submit`.",
      ],
      instead: [
        { when: "A short single-line value is entered", use: "VInput" },
        { when: "The text is part of a larger form with its own submit", use: "VInput with `textarea`" },
      ],
    },
    props: defineKeyProps(VComposer, [
      { name: "modelValue", type: "string", description: "The text, through `v-model`." },
      { name: "open", type: "boolean", default: "false", description: "Whether the field is open, through `v-model:open`." },
      { name: "status", type: "\"idle\" | \"sending\" | \"sent\" | \"error\"", default: "\"idle\"", description: "The delivery state of the caller's request." },
      { name: "initialValue", type: "string", default: "\"\"", description: "The baseline for the edited marker and Reset." },
      { name: "preview", type: "string", default: "\"\"", description: "The text of the collapsed row." },
      { name: "placeholder", type: "string", default: "\"\"", description: "The field's placeholder and accessible name." },
      { name: "openLabel", type: "string", default: "\"Write\"", description: "The call to action on the collapsed row." },
      { name: "submitLabel", type: "string", default: "\"Send\"", description: "The send button's label." },
      { name: "copyable", type: "boolean", default: "false", description: "Adds a copy button to the open header." },
      { name: "error", type: "string", description: "A validation message shown under the field." },
      { name: "helperText", type: "string", default: "\"\"", description: "A line under the field." },
      { name: "rows", type: "number", default: "5", description: "The field's height in rows." },
    ]),
  },
];
