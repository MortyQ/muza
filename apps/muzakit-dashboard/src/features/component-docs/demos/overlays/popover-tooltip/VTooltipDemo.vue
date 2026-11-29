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
    <VTooltip
      placement="right"
      text="On the right, the default"
    >
      <VButton
        text="Right"
        variant="neutral"
      />
    </VTooltip>
    <VTooltip
      :allow-html="true"
      placement="bottom"
      text="<b>HTML</b> with <em>markup</em>"
    >
      <VButton
        text="HTML"
        variant="neutral"
      />
    </VTooltip>
  </div>
</template>
