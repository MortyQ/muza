<script lang="ts" setup>
import { ref } from "vue";

import { VListEditor, type ListEditorItem } from "@muzakit/ui";

const wins = ref<ListEditorItem[]>([
  { text: "Cut cold-start latency in half" },
  { text: "Shipped the new onboarding" },
]);
</script>

<template>
  <VListEditor
    v-model="wins"
    :max-items="8"
    item-label="Win"
    label="Wins"
    marker="success"
  />
</template>
