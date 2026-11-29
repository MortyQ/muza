<script lang="ts" setup>
import { VCard } from "@muzakit/ui";
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-start gap-4">
    <VCard
      description="Everything below the header still comes from the default slot."
      icon="lucide:box"
      size="md"
      subtitle="With icon and description"
      title="Inventory"
      variant="elevated"
    >
      Body content.
    </VCard>
    <VCard
      clickable
      icon="lucide:mouse-pointer-click"
      size="md"
      subtitle="Emits click"
      title="Interactive"
      variant="outlined"
    >
      Hover me.
    </VCard>
  </div>
</template>
