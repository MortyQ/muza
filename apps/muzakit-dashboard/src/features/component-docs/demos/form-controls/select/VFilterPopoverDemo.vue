<script lang="ts" setup>
import { ref } from "vue";

import { VFilterPopover, type FilterKey, type FilterPopoverGroup } from "@muzakit/ui";

interface DemoFilters {
  status: string
  channel: string
  stock: string
  brands: string[]
}

const FILTER_GROUPS: FilterPopoverGroup<FilterKey<DemoFilters>>[] = [
  {
    key: "status",
    title: "Status",
    defaultValue: "all",
    options: [
      { label: "All", value: "all" },
      { label: "Active", value: "active" },
      { label: "Paused", value: "paused" },
      { label: "Archived", value: "archived" },
    ],
  },
  {
    key: "channel",
    title: "Channel",
    defaultValue: "all",
    options: [
      { label: "All", value: "all" },
      { label: "Amazon", value: "amazon" },
      { label: "Walmart", value: "walmart" },
      { label: "Target", value: "target" },
      { label: "TikTok Shop", value: "tiktok" },
    ],
  },
  {
    key: "stock",
    title: "Stock",
    defaultValue: "any",
    chipPrefix: "Stock: ",
    options: [
      { label: "Any", value: "any" },
      { label: "In stock", value: "in" },
      { label: "Low", value: "low" },
      { label: "Out", value: "out" },
    ],
  },
];

const filters = ref<DemoFilters>({ status: "all", channel: "all", stock: "any", brands: [] });
</script>

<template>
  <div class="flex flex-wrap items-start gap-3">
    <VFilterPopover
      v-model="filters"
      :groups="FILTER_GROUPS"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Filters: {{ filters.status }} / {{ filters.channel }} / {{ filters.stock }}.
  </p>
</template>
