<script lang="ts" setup>
import { ref } from "vue";

import { VButton, VUnsavedChangesModal } from "@muzakit/ui";

const open = ref(false);
const outcome = ref("");

const onConfirm = () => {
  open.value = false;
  outcome.value = "Discarded";
};

const onCancel = () => {
  open.value = false;
  outcome.value = "Kept editing";
};
</script>

<template>
  <div class="flex items-center gap-3">
    <VButton
      text="Close the drawer"
      variant="neutral"
      @click="open = true"
    />
    <span class="text-xs text-foreground-muted">{{ outcome }}</span>
    <VUnsavedChangesModal
      :open
      @cancel="onCancel"
      @confirm="onConfirm"
    >
      <template #description>
        <strong>Two fields</strong> have changed since the last save.
      </template>
    </VUnsavedChangesModal>
  </div>
</template>
