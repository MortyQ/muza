<script lang="ts" setup>
import { ref } from "vue";

import { VButton, VTable } from "@muzakit/ui";

import { listingColumns } from "./listings";

const emptyCleared = ref(0);

const clearEmptyFilters = () => {
  emptyCleared.value += 1;
};
</script>

<template>
  <p class="text-base text-foreground-secondary">
    <code>#empty-state</code> replaces the default icon, title and description.
    Cleared: <code>{{ emptyCleared }}</code>.
  </p>
  <VTable
    :columns="listingColumns"
    :data="[]"
    :height="240"
    :virtualized="false"
  >
    <template #empty-state>
      <div class="flex flex-col items-center gap-4">
        <p class="text-base text-foreground-secondary">
          No listings match these filters.
        </p>
        <VButton
          text="Clear filters"
          variant="secondary"
          @click="clearEmptyFilters"
        />
      </div>
    </template>
  </VTable>
</template>
