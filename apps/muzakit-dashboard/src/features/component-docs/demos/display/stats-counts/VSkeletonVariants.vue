<script lang="ts" setup>
import { VSkeleton } from "@muzakit/ui";

const LINE_SIZES = ["xs", "sm", "base", "lg", "xl", "2xl", "3xl"] as const;
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <VSkeleton
      shape="disc"
      width="2rem"
    />
    <VSkeleton
      height="3rem"
      shape="block"
      width="8rem"
    />
    <VSkeleton
      class="max-w-40"
      shape="line"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    A disc stands in for an avatar or icon, a block for anything with a known box, a line for
    text.
  </p>

  <div class="flex w-full max-w-xs flex-col gap-1">
    <VSkeleton
      v-for="size in LINE_SIZES"
      :key="size"
      :size
      width="50%"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    A line takes the line box of a type step, from <code>xs</code> to <code>3xl</code>, so the
    text that replaces it moves nothing. Unset, a line is <code>base</code>.
  </p>
</template>
