<script lang="ts" setup>
import { ref } from "vue";

import { VButton, VSkeleton, VStat } from "@muzakit/ui";

const isLoading = ref(false);
</script>

<template>
  <div class="flex flex-col gap-3">
    <div
      v-if="isLoading"
      aria-label="Loading revenue"
      class="flex flex-col gap-0.5"
      role="status"
    >
      <VSkeleton
        size="sm"
        width="4rem"
      />
      <VSkeleton
        size="2xl"
        width="9rem"
      />
      <VSkeleton
        size="sm"
        width="6rem"
      />
    </div>
    <VStat
      v-else
      hint="vs. last month"
      label="This month"
      value="$12,400.00"
    />
    <div>
      <VButton
        size="sm"
        variant="link"
        @click="isLoading = !isLoading"
      >
        {{ isLoading ? "Show figure" : "Show skeleton" }}
      </VButton>
    </div>
  </div>
  <p class="text-xs text-foreground-muted">
    VStat has no loading prop. While the figure is on its way, swap in VSkeleton lines that take
    the same line boxes, so nothing moves when the real figure arrives.
  </p>
</template>
