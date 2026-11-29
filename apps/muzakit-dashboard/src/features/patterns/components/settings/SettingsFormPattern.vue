<script lang="ts" setup>
import {
  NavigationGuardModal, VButton, VCard, VInput, VSegmentedControl, VSwitch, useToast,
} from "@muzakit/ui";

import { useSettingsForm } from "../../composables/useSettingsForm";
import { REPORT_DAY_OPTIONS } from "../../constants";

const toast = useToast();
const {
  draft, saving, isDirty, isValid, storeNameError, contactEmailError, save, cancel,
} = useSettingsForm();

const onSave = async () => {
  await save();
  toast.success("Settings saved", "Sample data, nothing was sent.");
};
</script>

<template>
  <VCard
    class="settings-form"
    padding="md"
  >
    <form
      class="settings-form__fields"
      novalidate
      @submit.prevent="onSave"
    >
      <VInput
        v-model="draft.storeName"
        :disabled="saving"
        :error="storeNameError"
        name="Store name"
      />
      <VInput
        v-model="draft.contactEmail"
        :disabled="saving"
        :error="contactEmailError"
        name="Contact email"
        type="email"
      />

      <VSwitch
        v-model="draft.notifications"
        :disabled="saving"
        false-label="Order notifications off"
        true-label="Order notifications on"
      />

      <div class="settings-form__group">
        <span class="settings-form__label">Weekly report day</span>
        <VSegmentedControl
          v-model="draft.reportDay"
          :disabled="saving"
          :options="REPORT_DAY_OPTIONS"
        />
      </div>

      <div class="settings-form__actions">
        <VButton
          :disabled="!isDirty || saving"
          text="Cancel"
          variant="neutral"
          @click="cancel"
        />
        <VButton
          :disabled="!isDirty || !isValid"
          :loading="saving"
          text="Save"
          type="submit"
        />
      </div>
    </form>

    <NavigationGuardModal :when="isDirty" />
  </VCard>
</template>

<style scoped>
.settings-form {
  max-width: 32rem;
}

.settings-form__fields {
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-lg);
}

.settings-form__group {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--ui-space-xs);
}

.settings-form__label {
  font-size: var(--ui-text-xs);
  line-height: var(--ui-leading-xs);
  color: var(--ui-foreground-muted);
}

.settings-form__actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--ui-space-sm);
}
</style>
