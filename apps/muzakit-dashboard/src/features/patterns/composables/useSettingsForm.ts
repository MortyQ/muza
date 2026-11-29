import { computed, ref } from "vue";

import { DEFAULT_SETTINGS } from "../constants";
import type { SettingsValues, UseSettingsFormReturn } from "../types";
import { mockDelay } from "../utils/mockDelay";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isSame = (a: SettingsValues, b: SettingsValues): boolean =>
  a.storeName === b.storeName
  && a.contactEmail === b.contactEmail
  && a.notifications === b.notifications
  && a.reportDay === b.reportDay;

export const useSettingsForm = (): UseSettingsFormReturn => {
  const saved = ref<SettingsValues>({ ...DEFAULT_SETTINGS });
  const draft = ref<SettingsValues>({ ...DEFAULT_SETTINGS });
  const saving = ref(false);

  const isDirty = computed<boolean>(() => !isSame(draft.value, saved.value));

  const storeNameError = computed<string>(() =>
    draft.value.storeName.trim() ? "" : "Store name is required");

  const contactEmailError = computed<string>(() => {
    const email = draft.value.contactEmail.trim();
    if (!email) return "Contact email is required";
    return EMAIL_PATTERN.test(email) ? "" : "Enter a valid email address";
  });

  const isValid = computed<boolean>(() => !storeNameError.value && !contactEmailError.value);

  const save = async (): Promise<void> => {
    saving.value = true;
    await mockDelay();

    saved.value = {
      ...draft.value,
      storeName: draft.value.storeName.trim(),
      contactEmail: draft.value.contactEmail.trim(),
    };
    draft.value = { ...saved.value };
    saving.value = false;
  };

  const cancel = (): void => {
    draft.value = { ...saved.value };
  };

  return {
    draft, saving, isDirty, isValid, storeNameError, contactEmailError, save, cancel,
  };
};
