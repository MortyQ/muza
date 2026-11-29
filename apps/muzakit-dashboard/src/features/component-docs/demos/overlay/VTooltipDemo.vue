<script lang="ts" setup>
import { VButton, VTooltip } from "@muzakit/ui";
</script>

<template>
  <div class="flex items-center gap-2">
    <VTooltip
      placement="top"
      text="Copy"
    >
      <VButton
        text="Narrow tooltip"
        variant="neutral"
      />
    </VTooltip>
  </div>
</template>
