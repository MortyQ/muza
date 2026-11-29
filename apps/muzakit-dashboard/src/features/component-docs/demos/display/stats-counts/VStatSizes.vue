<script lang="ts" setup>
import { VStat } from "@muzakit/ui";
</script>

<template>
  <div class="flex flex-wrap items-end gap-8">
    <VStat
      label="Medium"
      size="md"
      value="$12,400.00"
    />
    <VStat
      label="Large"
      size="lg"
      value="$12,400.00"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Unset, a stat is <code>md</code>.
  </p>
</template>
