<script lang="ts" setup>
import { ref } from "vue";

import { type CheckboxModelValue, VCheckbox } from "@muzakit/ui";

const single = ref<CheckboxModelValue>(true);
const channels = ref<CheckboxModelValue>(["amazon"]);
</script>

<template>
  <div class="flex flex-wrap items-start gap-8">
    <VCheckbox
      v-model="single"
      label="Send me a weekly summary"
    />
    <div class="flex flex-col gap-2">
      <VCheckbox
        v-model="channels"
        label="Amazon"
        value="amazon"
      />
      <VCheckbox
        v-model="channels"
        label="Walmart"
        value="walmart"
      />
      <VCheckbox
        v-model="channels"
        label="Target"
        value="target"
      />
    </div>
  </div>
  <p class="text-xs text-foreground-muted">
    Bound to a boolean it is a single box. Bound to an array, each box adds or removes its
    <code>value</code>: {{ Array.isArray(channels) ? channels.join(", ") || "none" : "-" }}.
  </p>
</template>
