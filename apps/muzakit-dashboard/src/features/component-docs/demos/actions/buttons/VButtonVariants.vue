<script lang="ts" setup>
import { VButton } from "@muzakit/ui";

const VARIANTS = [
  "primary", "secondary", "neutral", "info", "positive", "warning", "negative", "link",
] as const;
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <VButton
      v-for="variant in VARIANTS"
      :key="variant"
      :text="variant"
      :variant
    />
  </div>
  <p class="text-xs text-foreground-muted">
    <code>default</code> is an alias for <code>primary</code>, kept for call sites ported from
    so-platform.
  </p>

  <div class="flex flex-wrap items-center gap-3">
    <VButton
      icon="lucide:plus"
      text="With an icon"
    />
    <VButton
      aria-label="Add"
      icon="lucide:plus"
      variant="neutral"
    />
    <VButton
      text="As a link"
      to="/components/actions/buttons"
      variant="link"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    An icon and no text is an icon-only button, so give it an <code>aria-label</code>. Passing
    <code>to</code> renders a router link instead of a button.
  </p>
</template>
