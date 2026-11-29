<script lang="ts" setup>
import { ref } from "vue";

import { VSwitch } from "@muzakit/ui";

const plain = ref(false);
const labelled = ref(true);
const icons = ref(true);
const slotted = ref(false);
</script>

<template>
  <div class="flex flex-wrap items-center gap-6">
    <VSwitch v-model="plain" />
    <VSwitch
      v-model="labelled"
      false-label="Paused"
      true-label="Active"
    />
    <VSwitch
      v-model="icons"
      false-icon="lucide:x"
      true-icon="lucide:check"
    />
    <VSwitch v-model="slotted">
      Sync listings
    </VSwitch>
  </div>
  <p class="text-xs text-foreground-muted">
    The track is the accent when on. The label follows the value (<code>trueLabel</code>,
    <code>falseLabel</code>) or is the default slot; the thumb can carry an icon for each side.
  </p>
</template>
