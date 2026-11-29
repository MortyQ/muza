<script lang="ts" setup>
import { computed, ref } from "vue";

import { VButton, VCount, VStat } from "@muzakit/ui";
import { formatCurrency } from "@muzakit/utils";

const revenue = ref(12_400);
const revenueLabel = computed<string>(() => formatCurrency(revenue.value, { decimals: 2 }));

const nudge = (): void => {
  revenue.value = Math.max(0, revenue.value + Math.round((Math.random() - 0.4) * 2_000));
};

const changeLength = (): void => {
  revenue.value = revenue.value < 100_000 ? revenue.value * 12 : 840;
};
</script>

<template>
  <div class="flex flex-col gap-3">
    <VStat label="Revenue">
      <VCount :value="revenueLabel" />
    </VStat>
    <div class="flex flex-wrap items-center gap-3">
      <VButton
        size="sm"
        @click="nudge"
      >
        Nudge
      </VButton>
      <VButton
        size="sm"
        variant="secondary"
        @click="changeLength"
      >
        Change length
      </VButton>
    </div>
  </div>
  <p class="text-xs text-foreground-muted">
    Changed digits roll, last digit first; a change of length eases the width. Separators and the
    currency symbol stay still. Nothing rolls under reduced motion.
  </p>
</template>
