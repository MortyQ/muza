<script lang="ts" setup>
import { VCard, VCount, VSkeleton, VStat } from "@muzakit/ui";

const { label, value, hint, tone = "default", loading = false } = defineProps<{
  label: string
  value: string
  hint: string
  tone?: "default" | "danger"
  loading?: boolean
}>();
</script>

<template>
  <VCard padding="md">
    <VStat
      :hint
      :label
      :tone
      size="lg"
    >
      <span
        v-if="loading"
        :aria-label="`Loading ${label}`"
        class="kpi-card__skeleton"
        role="status"
      >
        <VSkeleton
          size="3xl"
          width="6rem"
        />
      </span>
      <VCount
        v-else
        :value
      />
    </VStat>
  </VCard>
</template>

<style scoped>
.kpi-card__skeleton {
  display: block;
}
</style>
