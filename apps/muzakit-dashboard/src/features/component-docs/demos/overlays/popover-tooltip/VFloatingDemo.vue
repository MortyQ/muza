<script lang="ts" setup>
import { VButton, VFloating } from "@muzakit/ui";
</script>

<template>
  <p class="text-base text-foreground-secondary">
    Opens on hover after a delay and stays open while the pointer travels to the
    content. Click-to-toggle still works; touch devices fall back to click only.
  </p>
  <div class="flex flex-wrap items-center gap-3">
    <VFloating
      :hover-delay="150"
      open-on-hover
    >
      <template #trigger>
        <VButton
          text="Hover me"
          variant="secondary"
        />
      </template>
      <template #content>
        <div class="px-4 py-3 text-base text-foreground">
          Opened on hover.
        </div>
      </template>
    </VFloating>

    <VFloating>
      <template #trigger>
        <VButton text="Click me" />
      </template>
      <template #content>
        <div class="px-4 py-3 text-base text-foreground">
          Click-only, as before.
        </div>
      </template>
    </VFloating>
  </div>
</template>
