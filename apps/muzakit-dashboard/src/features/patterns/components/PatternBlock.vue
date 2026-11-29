<script lang="ts" setup>
import { RouterLink } from "vue-router";

import { type LinkableComponent, docsPath } from "@/features/component-docs";

const { title, when, builtFrom } = defineProps<{
  title: string
  /** One line: when a screen needs this pattern. */
  when: string
  builtFrom: ReadonlyArray<LinkableComponent>
}>();
</script>

<template>
  <section class="pattern-block">
    <header class="pattern-block__header">
      <h2 class="pattern-block__title">
        {{ title }}
      </h2>
      <p class="pattern-block__when">
        {{ when }}
      </p>
    </header>

    <div class="pattern-block__body">
      <slot />
    </div>

    <footer class="pattern-block__footer">
      <span class="pattern-block__footer-label">Built from</span>
      <ul class="pattern-block__links">
        <li
          v-for="component in builtFrom"
          :key="component"
        >
          <RouterLink
            :to="docsPath(component)"
            class="pattern-block__link"
          >
            {{ component }}
          </RouterLink>
        </li>
      </ul>
    </footer>
  </section>
</template>

<style scoped>
.pattern-block {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: var(--ui-space-lg);
}

.pattern-block__header {
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-2xs);
}

.pattern-block__title {
  font-size: var(--ui-text-xl);
  line-height: var(--ui-leading-xl);
  font-weight: var(--ui-weight-strong);
  color: var(--ui-foreground);
}

.pattern-block__when {
  font-size: var(--ui-text-base);
  line-height: var(--ui-leading-base);
  color: var(--ui-foreground-secondary);
}

.pattern-block__body {
  min-width: 0;
}

.pattern-block__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--ui-space-sm) var(--ui-space-md);
}

.pattern-block__footer-label {
  font-size: var(--ui-text-xs);
  line-height: var(--ui-leading-xs);
  font-weight: var(--ui-weight-medium);
  letter-spacing: var(--ui-tracking-caps);
  text-transform: uppercase;
  color: var(--ui-foreground-muted);
}

.pattern-block__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--ui-space-xs) var(--ui-space-md);
  list-style: none;
  margin: 0;
  padding: 0;
}

.pattern-block__link {
  font-size: var(--ui-text-base);
  line-height: var(--ui-leading-base);
  color: var(--ui-foreground-secondary);
  text-decoration: underline;
  text-decoration-color: var(--ui-border-strong);
  text-underline-offset: 3px;
}

.pattern-block__link:hover {
  color: var(--ui-foreground);
}

.pattern-block__link:focus-visible {
  outline: 2px solid var(--ui-ring);
  outline-offset: 2px;
  border-radius: var(--ui-radius-xs);
}
</style>
