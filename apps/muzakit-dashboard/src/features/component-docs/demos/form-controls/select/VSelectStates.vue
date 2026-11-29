<script lang="ts" setup>
import { ref } from "vue";

import { VSelect, type SelectOption } from "@muzakit/ui";

const OPTIONS: SelectOption[] = [
  { label: "Amazon", value: "amazon" },
  { label: "Walmart", value: "walmart" },
];

const idle = ref<SelectOption | null>(null);
const filled = ref<SelectOption | null>(OPTIONS[0] ?? null);
const disabled = ref<SelectOption | null>(OPTIONS[1] ?? null);
const loading = ref<SelectOption | null>(null);
const empty = ref<SelectOption | null>(null);
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] items-start gap-4">
    <VSelect
      v-model="idle"
      :options="OPTIONS"
      name="Default"
    />
    <VSelect
      v-model="filled"
      :options="OPTIONS"
      name="With a value"
    />
    <VSelect
      v-model="disabled"
      :options="OPTIONS"
      disabled
      name="Disabled"
    />
    <VSelect
      v-model="loading"
      :options="OPTIONS"
      loading
      name="Loading"
    />
    <VSelect
      v-model="empty"
      :options="[]"
      name="No options"
      no-results-text="Nothing to choose from"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    VSelect has no size and no error prop: it stands at the field height of the other controls,
    and a validation message belongs in the form around it.
  </p>
</template>
