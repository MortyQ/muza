<script lang="ts" setup>
import { ref } from "vue";

import { VDatepicker } from "@muzakit/ui";

const SIZES = ["sm", "md", "lg"] as const;

const unset = ref<Date | null>(null);
const values = ref<Record<(typeof SIZES)[number], Date | null>>({ sm: null, md: null, lg: null });
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(12rem,1fr))] items-start gap-4">
    <VDatepicker
      v-model="unset"
      name="Unset (30px)"
    />
    <VDatepicker
      v-for="size in SIZES"
      :key="size"
      v-model="values[size]"
      :name="size"
      :size
    />
  </div>
</template>
