<script lang="ts" setup>
import { VButton } from "@muzakit/ui";

const SIZES = ["sm", "md", "lg"] as const;
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <VButton text="Unset (30px)" />
    <VButton
      v-for="size in SIZES"
      :key="size"
      :size
      :text="size"
    />
  </div>

  <div class="flex flex-wrap items-center gap-3">
    <VButton
      aria-label="Unset"
      icon="lucide:plus"
      variant="neutral"
    />
    <VButton
      v-for="size in SIZES"
      :key="size"
      :aria-label="size"
      :size
      icon="lucide:plus"
      variant="neutral"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    sm, md and lg are 28, 32 and 40px. Left unset the button is 30px, the height of an input and a
    select, so a toolbar row lines up without a size.
  </p>
</template>
