<script lang="ts" setup>
import { DragNDrop } from "@muzakit/ui";
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(20rem,1fr))] items-start gap-4">
    <DragNDrop disabled />
    <DragNDrop loading />
  </div>
  <p class="text-xs text-foreground-muted">
    Disabled and loading both block drops and picking.
  </p>
</template>
