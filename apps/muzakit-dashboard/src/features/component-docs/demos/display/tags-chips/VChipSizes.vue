<script lang="ts" setup>
import { VChip } from "@muzakit/ui";

const SIZES = ["sm", "md", "lg"] as const;
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <VChip
      v-for="size in SIZES"
      :key="size"
      icon="lucide:tag"
      :label="size"
      :size
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Unset, a chip is <code>md</code>.
  </p>
</template>
