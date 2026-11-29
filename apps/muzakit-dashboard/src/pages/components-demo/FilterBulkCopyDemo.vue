<script lang="ts" setup>
import { ref } from "vue";

import {
  type FilterKey,
  type FilterPopoverGroup,
  VBulkInput,
  VCopyButton,
  VFilterPopover,
} from "@muzakit/ui";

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
const identifiers = ref<string[]>([]);
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-wrap items-start gap-3">
      <VFilterPopover
        v-model="filters"
        :groups="FILTER_GROUPS"
      />
      <div class="w-80 max-w-full">
        <VBulkInput
          v-model="identifiers"
          chip-label="SKUs"
          icon="lucide:search"
          list-title="SKU list"
          name="Search SKU"
          placeholder="One SKU, or paste a list"
        />
      </div>
    </div>

    <p class="text-xs text-foreground-muted">
      Filters: {{ filters.status }} / {{ filters.channel }} / {{ filters.stock }}.
      Identifiers ({{ identifiers.length }}): {{ identifiers.join(", ") || "none" }}.
    </p>

    <div class="flex items-center gap-2 text-base text-foreground">
      <span>Order 810029621137</span>
      <VCopyButton
        label="order id"
        value="810029621137"
      />
    </div>
  </div>
</template>
