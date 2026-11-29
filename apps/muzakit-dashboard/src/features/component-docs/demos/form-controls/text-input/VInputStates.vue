<script lang="ts" setup>
import { ref } from "vue";

import { VInput } from "@muzakit/ui";

const idle = ref("");
const filled = ref("Brightleaf");
const disabled = ref("Locked value");
const loading = ref("Checking...");
const failed = ref("not-an-email");
const helped = ref("");
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] items-start gap-4">
    <VInput
      v-model="idle"
      name="Default"
      placeholder="Click to focus"
    />
    <VInput
      v-model="filled"
      name="With a value"
    />
    <VInput
      v-model="disabled"
      disabled
      name="Disabled"
    />
    <VInput
      v-model="loading"
      loading
      name="Loading"
    />
    <VInput
      v-model="failed"
      error="Enter a valid email address"
      name="Error"
    />
    <VInput
      v-model="helped"
      helper-text="Shown under the field"
      name="Helper text"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Focus draws the ring and floats the label. <code>error</code> sets a message directly; a
    <code>validation</code> object does the same from its first error.
  </p>
</template>
