<script lang="ts" setup>
import {
  KpiPatterns, OrdersPatterns, SettingsPatterns, StatesPatterns,
} from "@/features/patterns";
</script>

<template>
  <div class="home-page">
    <header class="home-page__intro">
      <h1 class="home-page__title">
        Patterns
      </h1>
      <p class="home-page__caption">
        Components assembled the way a real screen uses them. Every figure and row here is
        sample data held in memory.
      </p>
    </header>

    <OrdersPatterns />
    <KpiPatterns />
    <SettingsPatterns />
    <StatesPatterns />
  </div>
</template>

<style scoped>
.home-page {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: var(--ui-space-3xl);
}

.home-page__intro {
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-xs);
}

.home-page__title {
  font-size: var(--ui-text-xl);
  line-height: var(--ui-leading-xl);
  font-weight: var(--ui-weight-strong);
  color: var(--ui-foreground);
}

.home-page__caption {
  font-size: var(--ui-text-base);
  line-height: var(--ui-leading-base);
  color: var(--ui-foreground-secondary);
}
</style>
