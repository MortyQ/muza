<script lang="ts" setup>
import type { DocsUsage } from "../types";
import { splitCode } from "../utils/splitCode";

const { usage } = defineProps<{
  usage: DocsUsage
}>();
</script>

<template>
  <div class="docs-usage">
    <div class="docs-usage__group">
      <h4 class="docs-usage__label">
        Use it when
      </h4>
      <ul class="docs-usage__list">
        <li
          v-for="line in usage.use"
          :key="line"
        >
          <template
            v-for="(part, index) in splitCode(line)"
            :key="index"
          >
            <code v-if="part.code">{{ part.text }}</code>
            <template v-else>
              {{ part.text }}
            </template>
          </template>
        </li>
      </ul>
    </div>

    <div
      v-if="usage.instead.length"
      class="docs-usage__group"
    >
      <h4 class="docs-usage__label">
        Use something else when
      </h4>
      <ul class="docs-usage__list">
        <li
          v-for="entry in usage.instead"
          :key="entry.use"
        >
          {{ entry.when }}: <code>{{ entry.use }}</code>
        </li>
      </ul>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.docs-usage {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); /* literal: column floor */
  gap: var(--ui-space-lg);
}

.docs-usage__group {
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-sm);
}

.docs-usage__label {
  margin: 0;
  font-size: var(--ui-text-xs);
  line-height: var(--ui-leading-xs);
  font-weight: var(--ui-weight-strong);
  letter-spacing: var(--ui-tracking-caps);
  text-transform: uppercase;
  color: var(--ui-foreground-muted);
}

.docs-usage__list {
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-xs);
  margin: 0;
  padding-left: var(--ui-space-lg);
  font-size: var(--ui-text-base);
  line-height: var(--ui-leading-base);
  color: var(--ui-foreground-secondary);
}

code {
  padding: 0.05rem 0.3rem; /* literal: inline code chip */
  border-radius: var(--ui-radius-xs);
  background-color: var(--ui-surface-hover);
  color: var(--ui-foreground-secondary);
  font-size: var(--ui-text-base);
}
</style>
