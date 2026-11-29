<script lang="ts" setup>
import { VMeter } from "@muzakit/ui";

const SIZES = ["sm", "md"] as const;
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-4">
    <VMeter
      v-for="size in SIZES"
      :key="size"
      :label="size"
      :max="100"
      :size
      :value="70"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Unset, a meter is <code>sm</code>.
  </p>
</template>
