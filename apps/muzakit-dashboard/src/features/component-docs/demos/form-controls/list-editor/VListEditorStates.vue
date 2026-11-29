<script lang="ts" setup>
import { ref } from "vue";

import { type FieldValidation, VListEditor, type ListEditorItem } from "@muzakit/ui";

const limited = ref<ListEditorItem[]>([{ text: "First" }, { text: "Second" }]);
const invalidRow = ref<ListEditorItem[]>([{ text: "ok" }, { text: "x" }]);
const empty = ref<ListEditorItem[]>([{ text: "" }]);

const requiredValidation: FieldValidation = {
  $error: true,
  $errors: [{ $message: "Add at least one item" }],
  $dirty: true,
  $invalid: true,
  $pending: false,
  $touch: () => {},
  $reset: () => {},
};

const itemError = (item: ListEditorItem): string | null =>
  item.text.length < 2 ? "At least 2 characters" : null;
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(18rem,1fr))] items-start gap-6">
    <VListEditor
      v-model="limited"
      :max-items="2"
      label="At the limit (maxItems 2)"
    />
    <VListEditor
      v-model="invalidRow"
      :item-error
      label="A row error"
    />
    <VListEditor
      v-model="empty"
      :validation="requiredValidation"
      label="A list error"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    At <code>maxItems</code> the add button is disabled and says why. <code>itemError</code>
    marks one row by item, not by index, so removing a row cannot move its error onto another.
  </p>
</template>
