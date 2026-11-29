<script lang="ts" setup>
import { ref } from "vue";

import { VDatepicker } from "@muzakit/ui";

const launchDate = ref<Date | null>(null);
const range = ref<Date[] | null>(null);
const clearable = ref<Date | null>(new Date());
const required = ref<Date | null>(null);
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] items-start gap-4">
    <VDatepicker
      v-model="launchDate"
      name="Launch date"
    />
    <VDatepicker
      v-model="range"
      name="Date range"
      range
    />
    <VDatepicker
      v-model="clearable"
      clearable
      name="Clearable"
    />
    <VDatepicker
      v-model="required"
      name="Required"
      required
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Other attributes, such as <code>range</code>, pass through to the underlying calendar. The
    calendar opens above any modal or drawer, unclipped.
  </p>
</template>
