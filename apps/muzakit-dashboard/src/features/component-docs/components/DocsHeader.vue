<script lang="ts" setup>
const { id, component, purpose, importLine } = defineProps<{
  id: string
  component: string
  purpose: string
  importLine: string
}>();
</script>

<template>
  <header
    :id
    class="docs-header"
  >
    <h2 class="docs-header__name">
      {{ component }}
    </h2>
    <p class="docs-header__purpose">
      {{ purpose }}
    </p>
    <code class="docs-header__import">{{ importLine }}</code>
  </header>
</template>

<style lang="scss" scoped>
.docs-header {
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-xs);
  scroll-margin-top: var(--ui-space-2xl);
}

.docs-header__name {
  margin: 0;
  font-size: var(--ui-text-lg);
  line-height: var(--ui-leading-lg);
  font-weight: var(--ui-weight-strong);
  color: var(--ui-foreground);
}

.docs-header__purpose {
  margin: 0;
  font-size: var(--ui-text-base);
  line-height: var(--ui-leading-base);
  color: var(--ui-foreground-secondary);
}

.docs-header__import {
  align-self: flex-start;
  max-width: 100%;
  padding: var(--ui-space-xs) var(--ui-space-md);
  border-radius: var(--ui-radius);
  background-color: var(--ui-surface-sunken);
  color: var(--ui-foreground-secondary);
  font-size: var(--ui-text-base);
  line-height: var(--ui-leading-base);
  overflow-x: auto;
  white-space: pre;
}
</style>
