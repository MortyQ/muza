<script lang="ts" setup>
import { ref } from "vue";

import { VListEditor, type ListEditorItem } from "@muzakit/ui";

const wins = ref<ListEditorItem[]>([
  { text: "Cut cold-start latency in half" },
  { text: "Shipped the new onboarding" },
]);
const risks = ref<ListEditorItem[]>([{ text: "" }]);
const notes = ref<ListEditorItem[]>([{ text: "Reprice the bundle" }]);
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(18rem,1fr))] items-start gap-6">
    <VListEditor
      v-model="wins"
      :max-items="8"
      item-label="Win"
      label="Wins"
      marker="success"
    />
    <VListEditor
      v-model="risks"
      item-label="Risk"
      label="Risks (manual only)"
      marker="danger"
      modes="manual"
    />
    <VListEditor
      v-model="notes"
      item-label="Note"
      label="Notes (bulk only)"
      marker="info"
      modes="bulk"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    By default a Manual and Bulk toggle switches between one field per row and one pasted block.
    A single <code>modes</code> value locks to it and hides the toggle. <code>marker</code> picks
    the bullet tone: primary, success, warning, danger or info.
  </p>
</template>
