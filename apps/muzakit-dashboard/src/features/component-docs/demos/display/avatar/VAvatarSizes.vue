<script lang="ts" setup>
import { VAvatar } from "@muzakit/ui";

const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <VAvatar
      v-for="size in SIZES"
      :key="size"
      name="Alice Johnson"
      :size
    />
  </div>
  <div class="flex flex-wrap items-center gap-3">
    <VAvatar
      :custom-size="56"
      name="Clara Kim"
    />
    <VAvatar
      :custom-size="72"
      name="David Chen"
      shape="square"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    <code>customSize</code> is a size in px and overrides the preset.
  </p>
</template>
