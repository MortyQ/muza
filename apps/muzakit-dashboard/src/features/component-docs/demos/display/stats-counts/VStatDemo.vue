<script lang="ts" setup>
import { computed, ref } from "vue";

import { VButton, VCard, VCount, VSkeleton, VStat, VTag } from "@muzakit/ui";
import { formatCurrency } from "@muzakit/utils";

const revenue = ref(12_400);
const revenueLabel = computed<string>(() => formatCurrency(revenue.value, { decimals: 2 }));
const isStatLoading = ref(false);

const nudgeRevenue = (): void => {
  revenue.value = Math.max(0, revenue.value + Math.round((Math.random() - 0.4) * 2_000));
};

const jumpRevenue = (): void => {
  revenue.value = revenue.value < 100_000 ? revenue.value * 12 : 840;
};
</script>

<template>
  <p class="text-base text-foreground-secondary">
    One figure per block. Changed digits roll, last digit first; a length change eases the
    width. Loading keeps the figure's own line boxes. Check under reduced motion too.
  </p>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-start gap-4">
    <VCard title="Revenue">
      <div class="flex flex-col gap-3">
        <div
          v-if="isStatLoading"
          aria-label="Loading revenue"
          class="flex flex-col gap-0.5"
          role="status"
        >
          <VSkeleton
            size="sm"
            width="4rem"
          />
          <VSkeleton
            size="2xl"
            width="9rem"
          />
          <VSkeleton
            size="sm"
            width="6rem"
          />
        </div>
        <VStat
          v-else
          hint="vs. last month"
          label="This month"
        >
          <VCount :value="revenueLabel" />
          <template #chip>
            <VTag
              color="success"
              label="+8.2%"
              rounded
            />
          </template>
        </VStat>
        <div class="flex flex-wrap items-center gap-3">
          <VButton
            size="sm"
            @click="nudgeRevenue"
          >
            Nudge
          </VButton>
          <VButton
            size="sm"
            variant="secondary"
            @click="jumpRevenue"
          >
            Change length
          </VButton>
          <VButton
            size="sm"
            variant="link"
            @click="isStatLoading = !isStatLoading"
          >
            {{ isStatLoading ? "Show figure" : "Show skeleton" }}
          </VButton>
        </div>
      </div>
    </VCard>
  </div>
</template>
