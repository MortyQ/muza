<script lang="ts" setup>
const { id, title, level = 3 } = defineProps<{
  id: string
  title: string
  /** Heading level: 2 for a block of a legacy page, 3 under a component header */
  level?: 2 | 3
}>();
</script>

<template>
  <section
    :id
    :aria-labelledby="`${id}-title`"
    class="docs-block"
  >
    <component
      :is="`h${level}`"
      :id="`${id}-title`"
      class="docs-block__title"
    >
      {{ title }}
    </component>
    <p
      v-if="$slots.description"
      class="docs-block__description"
    >
      <slot name="description" />
    </p>
    <div class="docs-block__demo">
      <slot />
    </div>
  </section>
</template>

<style lang="scss" scoped>
// The anchor exists from the first frame, so the block keeps a floor while its demo loads.
.docs-block {
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-md);
  min-height: 8rem; /* literal: room for the loading skeleton */
  scroll-margin-top: var(--ui-space-2xl);
}

.docs-block__title {
  margin: 0;
  font-size: var(--ui-text-base);
  line-height: var(--ui-leading-base);
  font-weight: var(--ui-weight-strong);
  color: var(--ui-foreground);
}

.docs-block__description {
  margin: 0;
  font-size: var(--ui-text-base);
  line-height: var(--ui-leading-base);
  color: var(--ui-foreground-secondary);
}

.docs-block__demo {
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-md);
  min-width: 0;
}

.docs-block :deep(code) {
  padding: 0.05rem 0.3rem; /* literal: inline code chip */
  border-radius: var(--ui-radius-xs);
  background-color: var(--ui-surface-hover);
  color: var(--ui-foreground-secondary);
  font-size: var(--ui-text-base);
}
</style>
