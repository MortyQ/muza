<script lang="ts" setup>
import { computed, ref, useId } from "vue";

import VButton from "../base/VButton.vue";

import { describeSeparators, parseBulkList } from "./VBulkInput.utils";

const { items, separators = undefined, title } = defineProps<{
  items: ReadonlyArray<string>
  separators?: ReadonlyArray<string>
  title: string
}>();

const emit = defineEmits<{
  apply: [items: string[]]
  cancel: []
}>();

const hintId = useId();

// Seeded once, one item per line. The draft belongs to the user from here on, so a later change
// of `items` must not overwrite it; the popover mounts this fresh on every open.
const draft = ref<string>(items.join("\n"));

const summary = computed(() => parseBulkList(draft.value, separators));
const hint = computed<string>(() => `Separate by ${describeSeparators(separators)}`);

const onClear = () => {
  draft.value = "";
};
const onApply = () => {
  emit("apply", summary.value.unique);
};
const onCancel = () => {
  emit("cancel");
};
</script>

<template>
  <div class="v-bulk-editor">
    <div class="v-bulk-editor__head">
      <b class="v-bulk-editor__title">{{ title }}</b>
      <span class="v-bulk-editor__count">{{ summary.unique.length }} items</span>
    </div>

    <!-- Native: VInput's textarea cannot take a monospace face. -->
    <textarea
      v-model="draft"
      :aria-describedby="hintId"
      :aria-label="`${title}, one per line`"
      class="v-bulk-editor__textarea"
      spellcheck="false"
    />

    <div class="v-bulk-editor__meta">
      <span class="v-bulk-editor__num">{{ summary.unique.length }} unique</span>
      <span
        v-if="summary.duplicates > 0"
        class="v-bulk-editor__num v-bulk-editor__dupes"
      >
        {{ summary.duplicates }} duplicates removed
      </span>
      <span
        :id="hintId"
        class="v-bulk-editor__hint"
      >{{ hint }}</span>
    </div>

    <div class="v-bulk-editor__footer">
      <VButton
        text="Clear"
        variant="link"
        @click="onClear"
      />

      <div class="v-bulk-editor__actions">
        <VButton
          text="Cancel"
          variant="neutral"
          @click="onCancel"
        />
        <VButton
          text="Apply"
          variant="primary"
          @click="onApply"
        />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use "../../styles/components/inputs/vbulkinputeditor.scss";
</style>
