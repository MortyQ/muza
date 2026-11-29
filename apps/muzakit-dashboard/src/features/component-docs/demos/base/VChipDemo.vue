<script lang="ts" setup>
import { ref } from "vue";

import { VChip } from "@muzakit/ui";

const selectedChip = ref<string | null>("design");
const selectedTags = ref<string[]>(["vue"]);
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <VChip
      color="primary"
      label="Filled"
      variant="filled"
    />
    <VChip
      color="success"
      label="Soft"
      variant="soft"
    />
    <VChip
      color="danger"
      label="Outlined"
      variant="outlined"
    />
    <VChip
      color="warning"
      icon="lucide:zap"
      label="With icon"
    />
    <VChip
      badge="New"
      color="info"
      label="With badge"
    />
    <VChip
      closable
      label="Closable"
    />
    <VChip
      disabled
      label="Disabled"
    />
  </div>

  <p class="text-xs text-foreground-muted">
    Single select — model: <code>{{ selectedChip ?? "null" }}</code>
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
    Multi select — model: <code>{{ selectedTags.join(", ") || "empty" }}</code>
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
