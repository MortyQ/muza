<script lang="ts" setup>
import { VCard, VScrollPanel } from "@muzakit/ui";
</script>

<template>
  <div class="grid gap-4 md:grid-cols-2">
    <VCard title="Inside a card">
      <VScrollPanel max-height="140px">
        <p
          v-for="n in 12"
          :key="n"
          class="text-base text-foreground-secondary"
        >
          Scrollable line {{ n }}
        </p>
      </VScrollPanel>
    </VCard>
    <VScrollPanel max-height="188px">
      <p
        v-for="n in 12"
        :key="n"
        class="text-base text-foreground-secondary"
      >
        Scrollable line {{ n }} · on the page
      </p>
    </VScrollPanel>
  </div>
</template>
