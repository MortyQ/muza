<script lang="ts" setup>
import { VTag } from "@muzakit/ui";

const SIZES = ["xs", "sm", "md", "lg"] as const;
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <VTag
      v-for="size in SIZES"
      :key="size"
      color="info"
      icon="lucide:tag"
      :label="size"
      :size
    />
  </div>
  <p class="text-xs text-foreground-muted">
    The icon scales with the size. Unset, a tag is <code>sm</code>.
  </p>
</template>
