<script lang="ts" setup>
import { ref } from "vue";

import { VButton, VSwitch } from "@muzakit/ui";

const VARIANTS = [
  "primary", "secondary", "neutral", "info", "positive", "warning", "negative", "link",
] as const;

const ACTION_MS = 1500;

// Page-wide overrides, so every variant can be flipped into one state and compared.
const forceLoading = ref(false);
const forceDisabled = ref(false);

// A real async action: the button carries `loading` until the request settles.
const pending = ref(false);

const runAction = () => {
  pending.value = true;
  setTimeout(() => {
    pending.value = false;
  }, ACTION_MS);
};
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <VButton text="Default" />
    <VButton
      disabled
      text="Disabled"
    />
    <VButton
      loading
      text="Loading"
    />
    <VButton
      disabled
      text="Disabled"
      variant="neutral"
    />
    <VButton
      loading
      text="Loading"
      variant="neutral"
    />
    <VButton
      aria-label="Loading"
      loading
      variant="neutral"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    A disabled button is dimmed. A loading button keeps its look, shows a spinner and blocks input,
    because it is busy with what was just asked of it rather than unavailable.
  </p>

  <div class="flex flex-wrap items-center gap-3">
    <VSwitch
      v-model="forceLoading"
      false-label="All loading"
      true-label="All loading"
    />
    <VSwitch
      v-model="forceDisabled"
      false-label="All disabled"
      true-label="All disabled"
    />
  </div>
  <div class="flex flex-wrap items-center gap-3">
    <VButton
      v-for="variant in VARIANTS"
      :key="variant"
      :disabled="forceDisabled"
      :loading="forceLoading"
      :text="variant"
      :variant
    />
  </div>

  <div class="flex flex-wrap items-center gap-3">
    <VButton
      :loading="pending"
      icon="lucide:save"
      text="Save changes"
      @click="runAction"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Click it: <code>loading</code> stays on for a 1.5 second request, which is what the prop is
    for.
  </p>
</template>
