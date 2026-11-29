<script lang="ts" setup>
import { VTag } from "@muzakit/ui";
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <VTag
      color="primary"
      label="Built-in"
    />
    <VTag
      custom-color="--ui-info"
      label="--ui-info"
      variant="solid"
    />
    <VTag
      custom-color="--ui-success"
      label="--ui-success"
      variant="soft"
    />
    <VTag
      custom-color="--ui-warning"
      label="--ui-warning"
      variant="outline"
    />
    <VTag
      icon="lucide:arrow-right"
      icon-position="right"
      label="Icon right"
    />
  </div>
</template>
