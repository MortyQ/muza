<script lang="ts" setup>
import { VDate } from "@muzakit/ui";
</script>

<template>
  <div class="flex flex-wrap items-center gap-3 text-base">
    <VDate :value="null" />
    <VDate value="not a date" />
  </div>
  <p class="text-xs text-foreground-muted">
    <code>null</code> and a string that does not parse both show an em dash, so an absent
    moment is visible rather than blank.
  </p>
</template>
