import { VDatepicker } from "@muzakit/ui";

import type { DocsTemplate } from "../../types";
import { defineKeyProps } from "../../utils/defineKeyProps";

export const DATE_PICKER_TEMPLATES: DocsTemplate[] = [
  {
    component: "VDatepicker",
    purpose: "A date field whose calendar opens above any modal or drawer, unclipped.",
    importLine: "import { VDatepicker } from \"@muzakit/ui\";",
    variants: () => import("../../demos/form-controls/date-picker/VDatepickerVariants.vue"),
    sizes: () => import("../../demos/form-controls/date-picker/VDatepickerSizes.vue"),
    states: () => import("../../demos/form-controls/date-picker/VDatepickerStates.vue"),
    usage: {
      use: [
        "The reader picks a calendar date or a date range.",
        "Extra attributes, such as `range`, pass through to the underlying calendar.",
      ],
      instead: [
        { when: "A timestamp is shown, not entered", use: "VDate" },
        { when: "The reader picks a period like day, week or month", use: "VSegmentedControl" },
      ],
    },
    props: defineKeyProps(VDatepicker, [
      { name: "modelValue", type: "Date | Date[] | null", description: "The date, or a range, through `v-model`." },
      { name: "name", type: "string", default: "\"\"", description: "The label above the field." },
      { name: "size", type: "\"sm\" | \"md\" | \"lg\"", description: "28, 32 or 40px. Unset is 30px." },
      { name: "required", type: "boolean", description: "Draws the marker and sets `aria-required`. Inferred from `validation`." },
      { name: "validation", type: "FieldValidation", description: "A Vuelidate-shaped object; its first error is shown." },
      { name: "helperText", type: "string", default: "\"\"", description: "A line under the field." },
      { name: "icon", type: "string", default: "\"lucide:calendar\"", description: "The icon in the field." },
      { name: "autoApply", type: "boolean", default: "true", description: "Applies a pick at once, with no confirm button." },
      { name: "clearable", type: "boolean", default: "false", description: "Adds a button that clears the date." },
      { name: "width", type: "string", description: "A CSS width for the field." },
    ]),
  },
];
