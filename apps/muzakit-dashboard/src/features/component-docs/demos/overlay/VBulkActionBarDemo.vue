<script lang="ts" setup>
import { ref } from "vue";

import { VBulkActionBar, VButton, VCheckbox } from "@muzakit/ui";

const ROWS = ["SKU-1001", "SKU-1002", "SKU-1003", "SKU-1004", "SKU-1005", "SKU-1006"];

const selected = ref<string[]>([]);
const page = ref(1);

const toggle = (sku: string, value: boolean) => {
  selected.value = value ? [...selected.value, sku] : selected.value.filter(s => s !== sku);
};
</script>

<template>
  <div class="flex flex-col gap-3">
    <div class="flex flex-wrap gap-4">
      <VCheckbox
        v-for="sku in ROWS"
        :key="sku"
        :label="sku"
        :model-value="selected.includes(sku)"
        @update:model-value="toggle(sku, $event === true)"
      />
    </div>
    <div class="flex items-center gap-2">
      <VButton
        :text="`Page ${page}: next page clears the selection`"
        variant="neutral"
        @click="page += 1"
      />
    </div>
    <VBulkActionBar
      v-model="selected"
      :clear-on="page"
      :items="ROWS"
    >
      <template #actions>
        <VButton
          size="sm"
          text="Archive"
          variant="neutral"
        />
      </template>
    </VBulkActionBar>
  </div>
</template>
