<script lang="ts" setup>
import { ref } from "vue";

import { VBulkInput } from "@muzakit/ui";

const identifiers = ref<string[]>([]);
</script>

<template>
  <div class="w-80 max-w-full">
    <VBulkInput
      v-model="identifiers"
      chip-label="SKUs"
      icon="lucide:search"
      list-title="SKU list"
      name="Search SKU"
      placeholder="One SKU, or paste a list"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Identifiers ({{ identifiers.length }}): {{ identifiers.join(", ") || "none" }}.
  </p>
</template>
