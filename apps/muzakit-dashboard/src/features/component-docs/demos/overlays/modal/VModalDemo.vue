<script lang="ts" setup>
import { ref } from "vue";

import { useModal, VButton, VDatepicker, VModal } from "@muzakit/ui";

const MODAL_ID = "field-additions-demo-modal";

const { open: openModal } = useModal(MODAL_ID, false);

const CONFIRM_ID = "field-additions-demo-modal-confirm";
const SAVE_MS = 2000;

const { open: openConfirm, close: closeConfirm } = useModal(CONFIRM_ID, false);

const launchDate = ref<Date | null>(null);
const saving = ref(false);

const onConfirm = () => {
  saving.value = true;
  setTimeout(() => {
    saving.value = false;
    closeConfirm();
  }, SAVE_MS);
};
</script>

<template>
  <div class="flex gap-2">
    <VButton
      text="Modal with description"
      variant="neutral"
      @click="openModal"
    />
    <VButton
      text="Async confirm"
      variant="positive"
      @click="openConfirm"
    />
  </div>

  <VModal
    :id="CONFIRM_ID"
    :footer-actions="{ confirmText: 'Save', cancelText: 'Discard' }"
    :loading="saving"
    max-width="sm"
    title="Save changes"
    @confirm="onConfirm"
  >
    <p class="text-base text-foreground-secondary">
      Confirm keeps the dialog open and shows a spinner on the button for two seconds, as a
      request would.
    </p>
  </VModal>

  <VModal
    :id="MODAL_ID"
    description="The date picker below opens above the modal, unclipped."
    title="Schedule a launch"
  >
    <VDatepicker
      v-model="launchDate"
      name="Launch date"
    />
  </VModal>
</template>
