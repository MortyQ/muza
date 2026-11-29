<script lang="ts" setup>
import { ref } from "vue";

import { VSelect, type SelectOption } from "@muzakit/ui";

const MARKETPLACES: SelectOption[] = [
  { label: "Amazon", value: "amazon" },
  { label: "Walmart", value: "walmart" },
  { label: "TikTok Shop", value: "tiktok" },
  { label: "Target (not connected)", value: "target", $isDisabled: true },
];

const single = ref<SelectOption | null>(null);
const searchless = ref<SelectOption | null>(null);
const multiple = ref<SelectOption[]>([]);
const required = ref<SelectOption | null>(null);
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] items-start gap-4">
    <VSelect
      v-model="single"
      :options="MARKETPLACES"
      name="Marketplace"
    />
    <VSelect
      v-model="searchless"
      :options="MARKETPLACES"
      :searchable="false"
      name="Without search"
    />
    <VSelect
      v-model="multiple"
      :close-on-select="false"
      :options="MARKETPLACES"
      multiple
      name="Several marketplaces"
    />
    <VSelect
      v-model="required"
      :options="MARKETPLACES"
      name="Required"
      required
    />
  </div>
  <p class="text-xs text-foreground-muted">
    An option with <code>$isDisabled</code> is listed but cannot be picked. The list opens in a
    layer over the page, so a modal or a scrolling card does not clip it.
  </p>
</template>
