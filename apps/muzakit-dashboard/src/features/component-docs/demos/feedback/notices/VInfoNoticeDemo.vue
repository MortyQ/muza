<script lang="ts" setup>
import { VInfoNotice } from "@muzakit/ui";
</script>

<template>
  <div class="flex flex-col gap-3">
    <VInfoNotice
      subtitle="Rows you cannot see are still exported."
      title="Hidden columns are included"
      tone="info"
    />
    <VInfoNotice
      :features="[
        { icon: 'lucide:zap', title: 'Fast', description: 'Virtualized', tone: 'primary' },
        { icon: 'lucide:lock', title: 'Safe', description: 'Typed', tone: 'success' },
        { icon: 'lucide:layers', title: 'Grouped', description: 'Headers', tone: 'info' },
        { icon: 'lucide:pin', title: 'Pinned', description: 'Cross', tone: 'warning' },
      ]"
      hint="Every capability is opt-in via props."
      subtitle="What the table ships with"
      title="Feature grid layout"
    />
  </div>
</template>
