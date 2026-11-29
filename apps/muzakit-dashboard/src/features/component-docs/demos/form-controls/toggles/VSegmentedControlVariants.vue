<script lang="ts" setup>
import { ref } from "vue";

import { VSegmentedControl, type SegmentOption } from "@muzakit/ui";

const RANGES: SegmentOption<string>[] = [
  { label: "Day", value: "day" },
  { label: "Week", value: "week" },
  { label: "Month", value: "month" },
];

const VIEWS: SegmentOption<string>[] = [
  { label: "List", value: "list", icon: "lucide:list" },
  { label: "Grid", value: "grid", icon: "lucide:layout-grid" },
  { label: "Map", value: "map", icon: "lucide:map", disabled: true, tooltip: "Not available yet" },
];

const CHANNELS: SegmentOption<string>[] = [
  "Amazon", "Walmart", "Target", "TikTok Shop", "Shopify", "eBay", "Etsy", "Wayfair",
].map(label => ({ label, value: label }));

const range = ref("week");
const view = ref("list");
const stretched = ref("week");
const channel = ref("Wayfair");
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <VSegmentedControl
      v-model="range"
      :options="RANGES"
    />
    <VSegmentedControl
      v-model="view"
      :options="VIEWS"
    />
  </div>
  <VSegmentedControl
    v-model="stretched"
    :options="RANGES"
    full-width
  />
  <div class="max-w-sm">
    <VSegmentedControl
      v-model="channel"
      :options="CHANNELS"
      wrap
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Options can carry an icon, a tooltip and their own <code>disabled</code>. <code>wrap</code>
    lets the segments flow onto new rows instead of overflowing, so use it where the height may
    change.
  </p>
</template>
