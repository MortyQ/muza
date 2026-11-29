<script lang="ts" setup>
import { VTag } from "@muzakit/ui";

const VARIANTS = ["solid", "soft", "outline", "ghost"] as const;
const COLORS = ["primary", "success", "warning", "danger", "info", "neutral"] as const;
const CUSTOM_COLORS = ["--ui-info", "--ui-success", "--ui-warning"] as const;
</script>

<template>
  <div
    v-for="variant in VARIANTS"
    :key="variant"
    class="flex flex-wrap items-center gap-3"
  >
    <VTag
      v-for="color in COLORS"
      :key="color"
      :color
      :label="`${variant} ${color}`"
      :variant
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Soft is the default variant and neutral the default colour.
  </p>

  <div class="flex flex-wrap items-center gap-3">
    <VTag
      icon="lucide:star"
      label="Icon left"
    />
    <VTag
      icon="lucide:arrow-right"
      icon-position="right"
      label="Icon right"
    />
    <VTag
      color="success"
      label="Rounded"
      rounded
    />
    <VTag
      color="primary"
      icon="lucide:zap"
      label="Pill with icon"
      rounded
      variant="solid"
    />
  </div>

  <div class="flex flex-wrap items-center gap-3">
    <VTag
      color="primary"
      label="Built-in"
    />
    <VTag
      v-for="(token, index) in CUSTOM_COLORS"
      :key="token"
      :custom-color="token"
      :label="token"
      :variant="VARIANTS[index + 1]"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    <code>customColor</code> names a design-system custom property, for a tone outside the colour
    set. It takes precedence over <code>color</code>.
  </p>
</template>
