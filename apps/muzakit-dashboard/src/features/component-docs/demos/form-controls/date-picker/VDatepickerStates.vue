<script lang="ts" setup>
import { ref } from "vue";

import { type FieldValidation, VDatepicker } from "@muzakit/ui";

const idle = ref<Date | null>(null);
const filled = ref<Date | null>(new Date());
const disabled = ref<Date | null>(new Date());
const helped = ref<Date | null>(null);
const failed = ref<Date | null>(null);

const failedValidation: FieldValidation = {
  $error: true,
  $errors: [{ $message: "Pick a launch date" }],
  $dirty: true,
  $invalid: true,
  $pending: false,
  $touch: () => {},
  $reset: () => {},
};
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] items-start gap-4">
    <VDatepicker
      v-model="idle"
      name="Default"
    />
    <VDatepicker
      v-model="filled"
      name="With a value"
    />
    <VDatepicker
      v-model="disabled"
      disabled
      name="Disabled"
    />
    <VDatepicker
      v-model="helped"
      helper-text="Shown under the field"
      name="Helper text"
    />
    <VDatepicker
      v-model="failed"
      :validation="failedValidation"
      name="Error"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    An error comes from a <code>validation</code> object (Vuelidate-shaped); the field shows its
    first message and turns its border red.
  </p>
</template>
