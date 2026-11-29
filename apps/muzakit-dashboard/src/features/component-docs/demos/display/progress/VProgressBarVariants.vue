<script lang="ts" setup>
import { ref } from "vue";

import { VButton, VCard, VProgressBar } from "@muzakit/ui";

const progress = ref(42);
</script>

<template>
  <div class="flex flex-col gap-3">
    <VCard title="Catalog sync">
      <div class="flex flex-col gap-3">
        <VProgressBar
          :percentage="progress"
          step="Uploading listings"
        />
        <VProgressBar
          :percentage="progress / 2"
          :show-percentage="false"
        />
      </div>
    </VCard>
    <div class="flex flex-wrap items-center gap-3">
      <VButton
        text="-10"
        variant="secondary"
        @click="progress = Math.max(0, progress - 10)"
      />
      <VButton
        text="+10"
        @click="progress = Math.min(100, progress + 10)"
      />
    </div>
  </div>
  <p class="text-xs text-foreground-muted">
    The bar moves when its value changes. <code>step</code> names what is happening, and
    <code>showPercentage</code> turns the figure off.
  </p>
</template>
