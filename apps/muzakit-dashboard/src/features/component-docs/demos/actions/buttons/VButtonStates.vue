<script lang="ts" setup>
import { VButton } from "@muzakit/ui";
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <VButton text="Default" />
    <VButton
      disabled
      text="Disabled"
    />
    <VButton
      loading
      text="Loading"
    />
    <VButton
      disabled
      text="Disabled"
      variant="neutral"
    />
    <VButton
      loading
      text="Loading"
      variant="neutral"
    />
    <VButton
      aria-label="Loading"
      loading
      variant="neutral"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    A disabled button is dimmed. A loading button keeps its look, shows a spinner and blocks input,
    because it is busy with what was just asked of it rather than unavailable.
  </p>
</template>
