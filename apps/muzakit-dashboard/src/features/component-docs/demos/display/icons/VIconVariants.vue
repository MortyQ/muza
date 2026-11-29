<script lang="ts" setup>
import { VIcon } from "@muzakit/ui";

const ICONS = ["lucide:copy", "lucide:star", "lucide:settings", "lucide:trash-2"] as const;
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <VIcon
      v-for="icon in ICONS"
      :key="icon"
      :icon
    />
  </div>
  <p class="text-xs text-foreground-muted">
    An icon is a lucide name, such as <code>lucide:copy</code>.
  </p>

  <div class="flex flex-wrap items-center gap-4">
    <span class="flex items-center gap-2 text-danger">
      <VIcon icon="lucide:circle-alert" />
      Inherited
    </span>
    <span class="flex items-center gap-2">
      <VIcon
        color="var(--ui-success)"
        icon="lucide:circle-check"
      />
      Explicit
    </span>
  </div>
  <p class="text-xs text-foreground-muted">
    Unless told otherwise an icon takes the colour of the text around it, so tone it by tinting
    the parent. <code>color</code> is for the rare icon that must differ from its text.
  </p>
</template>
