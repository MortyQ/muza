<script lang="ts" setup>
import { ref } from "vue";

import { type ActionMenuItem, type ActionMenuPlacement, VActionMenu } from "@muzakit/ui";

const last = ref("nothing yet");

const PLACEMENTS: ActionMenuPlacement[] = ["bottom-left", "bottom-right", "top-left", "top-right"];

const ITEMS: ActionMenuItem[] = [
  { label: "Edit", icon: "lucide:pencil", onSelect: () => { last.value = "Edit"; } },
  { label: "Duplicate", icon: "lucide:copy", onSelect: () => { last.value = "Duplicate"; } },
  { label: "Publish", icon: "lucide:send", variant: "primary", onSelect: () => { last.value = "Publish"; } },
  { label: "Mark as reviewed", icon: "lucide:check", variant: "positive", onSelect: () => { last.value = "Mark as reviewed"; } },
  { label: "Archive", icon: "lucide:archive", variant: "warning", onSelect: () => { last.value = "Archive"; } },
  { label: "Delete", icon: "lucide:trash-2", variant: "danger", onSelect: () => { last.value = "Delete"; } },
  { label: "Synced 2 min ago", icon: "lucide:info", variant: "ghost", onSelect: () => {} },
];
</script>

<template>
  <div class="flex items-center gap-4">
    <VActionMenu
      :items="ITEMS"
      label="Row actions"
      placement="bottom-left"
    />
    <p class="text-xs text-foreground-muted">
      Chose: {{ last }}. Item variants are default, primary, positive, warning, danger and ghost
      (muted, informational). Arrow keys move, Home and End jump, Tab closes.
    </p>
  </div>

  <div class="flex flex-wrap items-center gap-6">
    <div
      v-for="placement in PLACEMENTS"
      :key="placement"
      class="flex items-center gap-2 text-xs text-foreground-muted"
    >
      <VActionMenu
        :items="ITEMS"
        :label="`Actions, ${placement}`"
        :placement
      />
      {{ placement }}
    </div>
  </div>
</template>
