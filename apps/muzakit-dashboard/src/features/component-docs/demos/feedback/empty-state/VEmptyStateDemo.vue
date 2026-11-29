<script lang="ts" setup>
import { ref } from "vue";

import { VButton, VCard, VEmptyState, VStat } from "@muzakit/ui";

const showEmpty = ref(true);
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-start gap-4">
    <VCard title="Overdue invoices">
      <VEmptyState
        v-if="showEmpty"
        text="Nothing overdue in this period"
      >
        <template #action>
          <VButton
            size="sm"
            variant="link"
            @click="showEmpty = false"
          >
            Show a figure
          </VButton>
        </template>
      </VEmptyState>
      <VStat
        v-else
        label="Overdue"
        size="lg"
        tone="danger"
        value="$3,180.00"
      />
    </VCard>
  </div>
</template>
