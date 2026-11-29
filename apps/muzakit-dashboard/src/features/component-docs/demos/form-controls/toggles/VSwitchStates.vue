<script lang="ts" setup>
import { ref } from "vue";

import { VSwitch } from "@muzakit/ui";

const off = ref(false);
const on = ref(true);
const disabledOff = ref(false);
const disabledOn = ref(true);
</script>

<template>
  <div class="flex flex-wrap items-center gap-6">
    <VSwitch
      v-model="off"
      false-label="Off"
      true-label="On"
    />
    <VSwitch
      v-model="on"
      false-label="Off"
      true-label="On"
    />
    <VSwitch
      v-model="disabledOff"
      disabled
      false-label="Disabled, off"
      true-label="Disabled, on"
    />
    <VSwitch
      v-model="disabledOn"
      disabled
      false-label="Disabled, off"
      true-label="Disabled, on"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    VSwitch has one size. It is controlled by its model: a click asks for a value, and the switch
    shows it only once the model holds it.
  </p>
</template>
