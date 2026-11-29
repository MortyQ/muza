<script lang="ts" setup>
import { computed } from "vue";

import { VSelect, type SelectOption } from "@muzakit/ui";

import type { DocsOutlineEntry } from "../types";

const { entries, activeId } = defineProps<{
  entries: ReadonlyArray<DocsOutlineEntry>
  activeId: string | null
}>();

const emit = defineEmits<{
  select: [id: string]
}>();

const options = computed<SelectOption[]>(() =>
  entries.map(({ id, name, level = 0 }) => ({
    label: level === 1 ? `– ${name}` : name,
    value: id,
  })));

const selected = computed<SelectOption | null>(
  () => options.value.find(option => option.value === activeId) ?? null,
);

const onPick = (option: SelectOption | SelectOption[] | null): void => {
  if (option === null || Array.isArray(option)) return;
  emit("select", String(option.value));
};
</script>

<template>
  <div class="docs-on-this-page">
    <VSelect
      :model-value="selected"
      :options
      class="docs-on-this-page__select"
      name="On this page"
      @update:model-value="onPick"
    />

    <nav
      aria-label="On this page"
      class="docs-on-this-page__nav"
    >
      <p class="docs-on-this-page__heading">
        On this page
      </p>
      <ul class="docs-on-this-page__list">
        <li
          v-for="entry in entries"
          :key="entry.id"
        >
          <a
            :aria-current="entry.id === activeId ? 'location' : undefined"
            :class="{
              'docs-on-this-page__link--active': entry.id === activeId,
              'docs-on-this-page__link--nested': entry.level === 1,
            }"
            :href="`#${entry.id}`"
            class="docs-on-this-page__link"
            @click.prevent="emit('select', entry.id)"
          >
            {{ entry.name }}
          </a>
        </li>
      </ul>
    </nav>
  </div>
</template>

<style lang="scss" scoped>
.docs-on-this-page__nav {
  display: none;
}

.docs-on-this-page__heading {
  margin: 0 0 var(--ui-space-sm);
  font-size: var(--ui-text-xs);
  line-height: var(--ui-leading-xs);
  font-weight: var(--ui-weight-strong);
  letter-spacing: var(--ui-tracking-caps);
  text-transform: uppercase;
  color: var(--ui-foreground-muted);
}

.docs-on-this-page__list {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
  border-left: 1px solid var(--ui-border-subtle);
}

.docs-on-this-page__link {
  display: block;
  margin-left: -1px; /* literal: the active bar overlaps the rail */
  padding: var(--ui-space-2xs) var(--ui-space-md);
  border-left: 1px solid transparent;
  font-size: var(--ui-text-base);
  line-height: var(--ui-leading-base);
  color: var(--ui-foreground-secondary);
  text-decoration: none;
  transition: color var(--ui-duration-instant) var(--ui-ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--ui-foreground);
    }
  }

  &:focus-visible {
    outline: 2px solid var(--ui-ring); /* literal: focus ring width */
    outline-offset: -2px; /* literal: ring stays inside the rail */
  }
}

.docs-on-this-page__link--nested {
  padding-left: var(--ui-space-2xl);
}

.docs-on-this-page__link--active {
  border-left-color: var(--ui-primary);
  color: var(--ui-primary);
  font-weight: var(--ui-weight-medium);
}

@media (min-width: 1280px) {
  .docs-on-this-page__select {
    display: none;
  }

  .docs-on-this-page__nav {
    display: block;
  }
}
</style>
