<script lang="ts" setup>
import { VIcon } from "@muzakit/ui";
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <VIcon icon="lucide:refresh-cw" />
    <VIcon
      icon="lucide:refresh-cw"
      loading
    />
  </div>
  <p class="text-xs text-foreground-muted">
    <code>loading</code> swaps the icon for a spinning loader of the same size.
  </p>
</template>
