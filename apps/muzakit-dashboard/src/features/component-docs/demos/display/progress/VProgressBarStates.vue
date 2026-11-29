<script lang="ts" setup>
import { VProgressBar } from "@muzakit/ui";
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-3">
    <VProgressBar
      :percentage="0"
      step="Queued"
    />
    <VProgressBar
      :percentage="55"
      step="Uploading listings"
    />
    <VProgressBar
      :percentage="100"
      step="Images"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    At 100% the bar turns green and shows the complete state. Values outside 0 to 100 are
    clamped.
  </p>
</template>
