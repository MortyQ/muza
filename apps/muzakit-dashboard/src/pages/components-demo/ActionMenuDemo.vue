<script lang="ts" setup>
import { ref } from "vue";

import { type ActionMenuItem, VActionMenu } from "@muzakit/ui";

const last = ref("nothing yet");

const ITEMS: ActionMenuItem[] = [
  { label: "Edit", icon: "lucide:pencil", onSelect: () => { last.value = "Edit"; } },
  { label: "Duplicate", icon: "lucide:copy", onSelect: () => { last.value = "Duplicate"; } },
  { label: "Archive", icon: "lucide:archive", variant: "warning", onSelect: () => { last.value = "Archive"; } },
  { label: "Delete", icon: "lucide:trash-2", variant: "danger", onSelect: () => { last.value = "Delete"; } },
  { label: "Synced 2 min ago", icon: "lucide:info", variant: "ghost", onSelect: () => {} },
];
</script>

<template>
  <div class="flex items-center gap-4">
    <VActionMenu
      :items="ITEMS"
      placement="bottom-left"
    />
    <VActionMenu
      :items="ITEMS"
      label="Row actions"
      placement="bottom-right"
    />
    <p class="text-xs text-foreground-muted">
      Chose: {{ last }}. Arrow keys move, Home and End jump, Tab closes.
    </p>
  </div>
</template>
