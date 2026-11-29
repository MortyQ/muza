<script lang="ts" setup>
import { VIcon } from "@muzakit/ui";

const SIZES = [12, 16, 20, 24, 32] as const;
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <div
      v-for="size in SIZES"
      :key="size"
      class="flex flex-col items-center gap-1"
    >
      <VIcon
        icon="lucide:star"
        :size
      />
      <span class="text-xs text-foreground-muted">{{ size }}</span>
    </div>
  </div>
  <p class="text-xs text-foreground-muted">
    The size is in px and defaults to 16.
  </p>
</template>
