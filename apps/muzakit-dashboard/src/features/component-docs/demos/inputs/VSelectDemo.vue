<script lang="ts" setup>
import { ref } from "vue";

import { VSelect, type SelectOption } from "@muzakit/ui";

const MARKETPLACES: SelectOption[] = [
  { label: "Amazon", value: "amazon" },
  { label: "Walmart", value: "walmart" },
  { label: "Target (not connected)", value: "target", $isDisabled: true },
];

const marketplace = ref<SelectOption | null>(null);
</script>

<template>
  <div class="max-w-sm">
    <VSelect
      v-model="marketplace"
      :options="MARKETPLACES"
      name="Marketplace"
      required
    />
  </div>
  <p class="text-xs text-foreground-muted">
    A required field, and a disabled option in the marketplace list.
  </p>
</template>
