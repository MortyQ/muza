<script lang="ts" setup>
import { VDate } from "@muzakit/ui";

const MOMENT = "2026-03-14T18:40:00Z";
</script>

<template>
  <div class="flex flex-col gap-2 text-base">
    <div class="flex flex-wrap items-center gap-3">
      <code class="text-xs text-foreground-muted">default</code>
      <VDate :value="MOMENT" />
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <code class="text-xs text-foreground-muted">yyyy-MM-dd</code>
      <VDate
        format="yyyy-MM-dd"
        :value="MOMENT"
      />
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <code class="text-xs text-foreground-muted">HH:mm</code>
      <VDate
        format="HH:mm"
        :value="MOMENT"
      />
    </div>
  </div>
  <p class="text-xs text-foreground-muted">
    The time is shown in the reader's own zone; hover for the UTC original. The format is a
    luxon format string.
  </p>
</template>
