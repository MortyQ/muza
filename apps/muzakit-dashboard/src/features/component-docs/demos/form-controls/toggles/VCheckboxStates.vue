<script lang="ts" setup>
import { computed, ref } from "vue";

import { type CheckboxModelValue, VCheckbox } from "@muzakit/ui";

const OPTIONS = ["amazon", "walmart", "target"];

const unchecked = ref<CheckboxModelValue>(false);
const checked = ref<CheckboxModelValue>(true);
const disabled = ref<CheckboxModelValue>(false);
const disabledChecked = ref<CheckboxModelValue>(true);
const selected = ref<string[]>(["amazon"]);

const all = computed<boolean>({
  get: () => selected.value.length === OPTIONS.length,
  set: (value) => { selected.value = value ? [...OPTIONS] : []; },
});
const isPartial = computed<boolean>(() => selected.value.length > 0 && !all.value);
</script>

<template>
  <div class="flex flex-wrap items-start gap-8">
    <div class="flex flex-col gap-2">
      <VCheckbox
        v-model="unchecked"
        label="Unchecked"
      />
      <VCheckbox
        v-model="checked"
        label="Checked"
      />
      <VCheckbox
        v-model="disabled"
        disabled
        label="Disabled"
      />
      <VCheckbox
        v-model="disabledChecked"
        disabled
        label="Disabled, checked"
      />
    </div>
    <div class="flex flex-col gap-2">
      <VCheckbox
        v-model="all"
        :indeterminate="isPartial"
        label="All marketplaces"
      />
      <div class="ml-6 flex flex-col gap-2">
        <VCheckbox
          v-for="option in OPTIONS"
          :key="option"
          v-model="selected"
          :label="option"
          :value="option"
        />
      </div>
    </div>
  </div>
  <p class="text-xs text-foreground-muted">
    <code>indeterminate</code> is the dash shown when a parent box covers some, not all, of its
    children. It is display only: the parent decides what a click does.
  </p>
</template>
