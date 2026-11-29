<script lang="ts" setup>
import { type MaybeRefOrGetter, toValue } from "vue";

import { useNavigationGuard } from "../../composables/useNavigationGuard";

import VUnsavedChangesModal from "./VUnsavedChangesModal.vue";

export interface NavigationGuardModalProps {
  /** Block navigation while this is true */
  when: MaybeRefOrGetter<boolean>
  title?: string
  description?: string
  confirmLabel?: string
  leaveLabel?: string
}

const {
  when,
  title = undefined,
  description = undefined,
  confirmLabel = undefined,
  leaveLabel = undefined,
} = defineProps<NavigationGuardModalProps>();

defineSlots<{
  description?: () => unknown
}>();

const { isPending, confirm, cancel } = useNavigationGuard({ when: () => toValue(when) });
</script>

<template>
  <VUnsavedChangesModal
    :confirm-label
    :description
    :leave-label
    :open="isPending"
    :title
    @cancel="cancel"
    @confirm="confirm"
  >
    <template
      v-if="$slots.description"
      #description
    >
      <slot name="description" />
    </template>
  </VUnsavedChangesModal>
</template>

<style lang="scss" scoped>
@use "../../styles/components/overlay/navigationguardmodal.scss";
</style>
