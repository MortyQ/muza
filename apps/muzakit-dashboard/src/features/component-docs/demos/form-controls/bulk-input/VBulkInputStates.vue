<script lang="ts" setup>
import { ref } from "vue";

import { VBulkInput } from "@muzakit/ui";

const empty = ref<string[]>([]);
const single = ref<string[]>(["B0CXYZ1234"]);
const list = ref<string[]>(["B0CXYZ1234", "B0CABC9876", "B0CQRS5555"]);
const disabled = ref<string[]>([]);
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] items-start gap-4">
    <VBulkInput
      v-model="empty"
      chip-label="ASINs"
      name="Empty"
    />
    <VBulkInput
      v-model="single"
      chip-label="ASINs"
      name="One value"
    />
    <VBulkInput
      v-model="list"
      chip-label="ASINs"
      name="A list"
    />
    <VBulkInput
      v-model="disabled"
      chip-label="ASINs"
      disabled
      name="Disabled"
    />
  </div>
</template>
