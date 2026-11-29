<script lang="ts" setup>
import { ref } from "vue";

import { VInput } from "@muzakit/ui";

const SIZES = ["sm", "md", "lg"] as const;

const unset = ref("");
const values = ref<Record<(typeof SIZES)[number], string>>({ sm: "", md: "", lg: "" });
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(12rem,1fr))] items-start gap-4">
    <VInput
      v-model="unset"
      name="Unset (30px)"
    />
    <VInput
      v-for="size in SIZES"
      :key="size"
      v-model="values[size]"
      :name="size"
      :size
    />
  </div>
  <p class="text-xs text-foreground-muted">
    sm, md and lg are 28, 32 and 40px. Left unset the field is 30px, the height of a button and a
    select.
  </p>
</template>
