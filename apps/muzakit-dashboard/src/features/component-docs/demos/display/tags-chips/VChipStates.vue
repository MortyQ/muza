<script lang="ts" setup>
import { ref } from "vue";

import { VChip } from "@muzakit/ui";

const selectedChip = ref<string | null>("design");
const selectedTags = ref<string[]>(["vue"]);
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <VChip
      active
      label="Selected"
    />
    <VChip
      disabled
      label="Disabled"
    />
    <VChip
      closable
      label="Closable"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    <code>active</code> shows the selected look for a chip that is not bound with
    <code>v-model</code>.
  </p>

  <p class="text-xs text-foreground-muted">
    Single select, model: <code>{{ selectedChip ?? "null" }}</code>
  </p>
  <div class="flex flex-wrap items-center gap-3">
    <VChip
      v-model="selectedChip"
      label="Design"
      value="design"
    />
    <VChip
      v-model="selectedChip"
      label="Engineering"
      value="engineering"
    />
    <VChip
      v-model="selectedChip"
      label="Research"
      value="research"
    />
  </div>

  <p class="text-xs text-foreground-muted">
    Multiple select, model: <code>{{ selectedTags.join(", ") || "empty" }}</code>
  </p>
  <div class="flex flex-wrap items-center gap-3">
    <VChip
      v-model="selectedTags"
      label="Vue"
      multiple
      value="vue"
    />
    <VChip
      v-model="selectedTags"
      label="TypeScript"
      multiple
      value="ts"
    />
    <VChip
      v-model="selectedTags"
      label="Vite"
      multiple
      value="vite"
    />
  </div>
</template>
