<script lang="ts" setup>
import { ref } from "vue";

import { VSegmentedControl, type SegmentOption } from "@muzakit/ui";

const SIZES = ["sm", "md", "lg"] as const;

const RANGES: SegmentOption<string>[] = [
  { label: "Day", value: "day" },
  { label: "Week", value: "week" },
  { label: "Month", value: "month" },
];

const unset = ref("week");
const values = ref<Record<(typeof SIZES)[number], string>>({ sm: "week", md: "week", lg: "week" });
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <VSegmentedControl
      v-model="unset"
      :options="RANGES"
    />
    <VSegmentedControl
      v-for="size in SIZES"
      :key="size"
      v-model="values[size]"
      :options="RANGES"
      :size
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Unset, sm, md and lg: 30, 28, 32 and 40px.
  </p>
</template>
