<script lang="ts" setup generic="T extends object">
import { computed } from "vue";

import VButton from "../base/VButton.vue";
import VChip from "../base/VChip.vue";
import VIcon from "../base/VIcon.vue";
import VFloating from "../overlay/VFloating.vue";

import type {
  FilterKey,
  FilterPopoverGroup,
  FilterSlotProps,
  FilterValue,
} from "./VFilterPopover.types";
import VSegmentedControl from "./VSegmentedControl.vue";

interface AppliedFilter {
  key: FilterKey<T>
  label: string
}

const { groups, label = "Filters" } = defineProps<{
  /** The titled groups, rendered in this order. Each names a key of the bound object. */
  groups: ReadonlyArray<FilterPopoverGroup<FilterKey<T>>>
  /** Trigger text. */
  label?: string
}>();

defineSlots<{
  /**
   * Replaces the segmented control of the group named by the slot, keeping its title.
   * `update` writes a new value for that key.
   */
  [K in FilterKey<T>]?: (props: FilterSlotProps) => unknown
}>();

/**
 * The bound object — a store's whole filter state or a small local `ref`. The component writes
 * only the keys of its groups, always as a new object, never in place.
 */
const model = defineModel<T>({ required: true });

const applied = computed<AppliedFilter[]>(() =>
  groups.flatMap((group) => {
    const value = valueOf(group);
    if (value === group.defaultValue) return [];

    // A value that matches no option is not shown as applied.
    const option = group.options.find(item => item.value === value);

    return option ? [{ key: group.key, label: `${group.chipPrefix ?? ""}${option.label}` }] : [];
  }),
);

const summary = computed<string>(() => applied.value.map(filter => filter.label).join(", "));

// A group's value is read straight from the bound object, so a write the owner declines (a guard)
// leaves the control on the bound value. A value that is not a string or number cannot be shown,
// and falls back to the default.
const valueOf = (group: FilterPopoverGroup<FilterKey<T>>): FilterValue => {
  const value: unknown = model.value[group.key];

  return typeof value === "string" || typeof value === "number" ? value : group.defaultValue;
};

const write = (key: FilterKey<T>, value: FilterValue) => {
  model.value = { ...model.value, [key]: value };
};

const onRemove = (key: FilterKey<T>) => {
  const group = groups.find(item => item.key === key);
  if (group) write(key, group.defaultValue);
};
</script>

<template>
  <VFloating
    class="v-filter-popover"
    content-class="v-filter-popover__content"
    placement="bottom-left"
  >
    <template #trigger>
      <VButton
        class="v-filter-popover__trigger"
        variant="neutral"
      >
        <template #iconLeft>
          <VIcon
            :size="15"
            icon="lucide:sliders-horizontal"
          />
        </template>
        <span class="v-filter-popover__label">{{ label }}</span>
        <span
          v-if="applied.length > 0"
          class="v-filter-popover__summary"
        >
          {{ summary }}
        </span>
        <span
          v-if="applied.length > 0"
          class="v-filter-popover__count"
        >
          {{ applied.length }}
        </span>
      </VButton>
    </template>

    <template #content>
      <div class="v-filter-popover__panel">
        <div
          v-if="applied.length > 0"
          class="v-filter-popover__chips"
        >
          <VChip
            v-for="filter in applied"
            :key="filter.key"
            :label="filter.label"
            closable
            size="sm"
            @close="onRemove(filter.key)"
          />
        </div>

        <div
          v-for="group in groups"
          :key="group.key"
          class="v-filter-popover__group"
        >
          <h4 class="v-filter-popover__title">
            {{ group.title }}
          </h4>

          <slot
            :name="group.key"
            :update="(value: FilterValue) => write(group.key, value)"
            :value="valueOf(group)"
          >
            <!-- `wrap`: long groups flow onto a second row instead of scrolling. -->
            <VSegmentedControl
              :model-value="valueOf(group)"
              :options="group.options"
              wrap
              @update:model-value="value => write(group.key, value)"
            />
          </slot>
        </div>
      </div>
    </template>
  </VFloating>
</template>

<style lang="scss" scoped>
@use "../../styles/components/inputs/vfilterpopover.scss";
</style>

<!-- teleported: VFloating's wrapper lands in <body>, out of reach of the scoped block. The styled
     popover caps itself at 320px; the groups need room for a row of segments, and the panel grows
     from the trigger's corner rather than its centre. -->
<style>
.v-floating-content.v-floating--styled.v-filter-popover__content {
  width: 28.75rem;
  max-width: calc(100vw - 2rem);
  transform-origin: top left;
}
</style>
