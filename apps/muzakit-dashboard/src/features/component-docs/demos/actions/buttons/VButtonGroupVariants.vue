<script lang="ts" setup>
import { VButton, VButtonGroup } from "@muzakit/ui";
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <VButtonGroup aria-label="Incident links">
      <VButton
        text="Seller Central"
        variant="neutral"
      />
      <VButton
        text="Slack"
        variant="neutral"
      />
      <VButton
        text="Runbook"
        variant="neutral"
      />
    </VButtonGroup>

    <VButtonGroup aria-label="Listing actions">
      <VButton
        icon="lucide:pencil"
        text="Edit"
        variant="neutral"
      />
      <VButton
        icon="lucide:archive"
        text="Archive"
        variant="warning"
      />
    </VButtonGroup>
  </div>
  <p class="text-xs text-foreground-muted">
    Each cell keeps its own variant. The group only joins them into one track.
  </p>
</template>
