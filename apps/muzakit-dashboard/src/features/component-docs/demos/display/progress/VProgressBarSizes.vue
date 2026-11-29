<script lang="ts" setup>
import { VProgressBar } from "@muzakit/ui";

const SIZES = ["sm", "md", "lg"] as const;
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-3">
    <VProgressBar
      v-for="size in SIZES"
      :key="size"
      :percentage="60"
      :size
      :step="size"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Unset, a bar is <code>md</code>.
  </p>
</template>
