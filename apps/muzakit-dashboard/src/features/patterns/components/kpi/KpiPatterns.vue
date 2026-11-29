<script lang="ts" setup>
import { useKpiCards } from "../../composables/useKpiCards";
import PatternBlock from "../PatternBlock.vue";

import KpiCard from "./KpiCard.vue";

const { cards, loading } = useKpiCards();
</script>

<template>
  <PatternBlock
    :built-from="['VStat', 'VCount', 'VSkeleton']"
    title="KPI row"
    when="Headline figures for the header's range and granularity; change either to refetch."
  >
    <div class="kpi-row">
      <KpiCard
        v-for="card in cards"
        :key="card.key"
        :hint="card.hint"
        :label="card.label"
        :loading
        :tone="card.tone"
        :value="card.value"
      />
    </div>
  </PatternBlock>
</template>

<style scoped>
.kpi-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--ui-space-md);
}

@media (min-width: 40rem) {
  .kpi-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 64rem) {
  .kpi-row {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
</style>
