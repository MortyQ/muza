<script lang="ts" setup>
import { ref } from "vue";

import { NavigationGuardModal, VButton } from "@muzakit/ui";

const hasUnsavedChanges = ref(false);
</script>

<template>
  <NavigationGuardModal :when="hasUnsavedChanges" />

  <div class="flex flex-wrap items-center gap-3">
    <VButton
      :text="hasUnsavedChanges ? 'Guard is ON' : 'Guard is OFF'"
      :variant="hasUnsavedChanges ? 'negative' : 'secondary'"
      @click="hasUnsavedChanges = !hasUnsavedChanges"
    />
  </div>
</template>
