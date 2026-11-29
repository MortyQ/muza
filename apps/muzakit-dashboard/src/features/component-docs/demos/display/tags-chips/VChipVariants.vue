<script lang="ts" setup>
import { VChip } from "@muzakit/ui";
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <VChip
      color="primary"
      label="Filled"
      variant="filled"
    />
    <VChip
      color="success"
      label="Soft"
      variant="soft"
    />
    <VChip
      color="danger"
      label="Outlined"
      variant="outlined"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Soft is the default variant.
  </p>

  <div class="flex flex-wrap items-center gap-3">
    <VChip
      color="warning"
      icon="lucide:zap"
      label="With icon"
    />
    <VChip
      badge="New"
      color="info"
      label="With badge"
    />
  </div>
</template>
