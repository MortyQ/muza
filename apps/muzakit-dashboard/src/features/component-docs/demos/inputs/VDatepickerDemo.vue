<script lang="ts" setup>
import { ref } from "vue";

import { VDatepicker } from "@muzakit/ui";

const launchDate = ref<Date | null>(null);
</script>

<template>
  <div class="max-w-sm">
    <VDatepicker
      v-model="launchDate"
      name="Launch date"
      required
    />
  </div>
</template>
