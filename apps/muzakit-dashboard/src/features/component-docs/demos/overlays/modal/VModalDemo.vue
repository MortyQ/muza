<script lang="ts" setup>
import { ref } from "vue";

import { useModal, VButton, VDatepicker, VModal } from "@muzakit/ui";

const MODAL_ID = "field-additions-demo-modal";

const { open: openModal } = useModal(MODAL_ID, false);

const launchDate = ref<Date | null>(null);
</script>

<template>
  <div class="flex gap-2">
    <VButton
      text="Modal with description"
      variant="neutral"
      @click="openModal"
    />
  </div>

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
