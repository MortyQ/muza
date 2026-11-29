<script lang="ts" setup>
const { id, name, summary } = defineProps<{
  id: string
  name: string
  summary: string
}>();
</script>

<template>
  <section
    :id
    :aria-labelledby="`${id}-title`"
    class="docs-section"
  >
    <h2
      :id="`${id}-title`"
      class="docs-section__title"
    >
      {{ name }}
    </h2>
    <p class="docs-section__summary">
      {{ summary }}
    </p>
    <div class="docs-section__demo">
      <slot />
    </div>
  </section>
</template>

<style lang="scss" scoped>
// The anchor exists from the first frame, so the section keeps a floor while its demo loads.
.docs-section {
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-md);
  min-height: 8rem; /* literal: room for the loading skeleton */
  scroll-margin-top: var(--ui-space-2xl);
}

.docs-section__title {
  margin: 0;
  font-size: var(--ui-text-lg);
  line-height: var(--ui-leading-lg);
  font-weight: var(--ui-weight-strong);
  color: var(--ui-foreground);
}

.docs-section__summary {
  margin: 0;
  font-size: var(--ui-text-base);
  line-height: var(--ui-leading-base);
  color: var(--ui-foreground-secondary);
}

.docs-section__demo {
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-md);
  min-width: 0;
}

.docs-section :deep(code) {
  padding: 0.05rem 0.3rem; /* literal: inline code chip */
  border-radius: var(--ui-radius-xs);
  background-color: var(--ui-surface-hover);
  /* Not inherited: a muted hint on the dark theme's hover surface is 4.0:1. */
  color: var(--ui-foreground-secondary);
  font-size: var(--ui-text-base);
}
</style>
