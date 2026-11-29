<script lang="ts" setup>
import { ref } from "vue";

import { VBulkInput } from "@muzakit/ui";

const identifiers = ref<string[]>([]);
const semicolons = ref<string[]>([]);
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] items-start gap-4">
    <VBulkInput
      v-model="identifiers"
      chip-label="SKUs"
      icon="lucide:search"
      list-title="SKU list"
      name="Search SKU"
      placeholder="One SKU, or paste a list"
    />
    <VBulkInput
      v-model="semicolons"
      :separators="[';']"
      chip-label="Codes"
      name="Semicolon separated"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Identifiers ({{ identifiers.length }}): {{ identifiers.join(", ") || "none" }}. One item stays
    a typed value; two or more, typed or pasted, turn the field into a chip that opens the list.
    By default new line, comma, semicolon and tab split the text.
  </p>
</template>
