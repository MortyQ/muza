<script lang="ts" setup>
import { VCopyButton } from "@muzakit/ui";
</script>

<template>
  <div class="flex flex-wrap items-center gap-6 text-base text-foreground">
    <span class="flex items-center gap-2">
      Order 810029621137
      <VCopyButton
        label="order id"
        value="810029621137"
      />
    </span>
    <span class="flex items-center gap-2">
      B0CXYZ1234
      <VCopyButton
        :size="12"
        label="ASIN"
        value="B0CXYZ1234"
      />
    </span>
  </div>
  <p class="text-xs text-foreground-muted">
    Hover for the tooltip, click to copy; the icon turns into a check for a moment. The button does
    not render in a browser without clipboard access.
  </p>
</template>
