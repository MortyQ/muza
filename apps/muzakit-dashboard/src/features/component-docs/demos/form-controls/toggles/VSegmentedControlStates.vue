<script lang="ts" setup>
import { ref } from "vue";

import { VSegmentedControl, type SegmentOption } from "@muzakit/ui";

const RANGES: SegmentOption<string>[] = [
  { label: "Day", value: "day" },
  { label: "Week", value: "week" },
  { label: "Month", value: "month" },
];

const idle = ref("week");
const disabled = ref("week");
const loading = ref("week");
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <VSegmentedControl
      v-model="idle"
      :options="RANGES"
    />
    <VSegmentedControl
      v-model="disabled"
      :options="RANGES"
      disabled
    />
    <VSegmentedControl
      v-model="loading"
      :options="RANGES"
      loading
    />
  </div>
  <p class="text-xs text-foreground-muted">
    <code>loading</code> means a selection is being saved: input is blocked and the selected
    segment shows a spinner. Move the model on click and roll it back if the write fails.
  </p>
</template>
