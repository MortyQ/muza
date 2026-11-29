<script lang="ts" setup>
import { computed, onBeforeUnmount, ref, useTemplateRef } from "vue";

import VButton from "../base/VButton.vue";
import VChip from "../base/VChip.vue";
import VIcon from "../base/VIcon.vue";
import VFloating from "../overlay/VFloating.vue";

import { parseBulkList } from "./VBulkInput.utils";
import VBulkInputEditor from "./VBulkInputEditor.vue";
import VInput from "./VInput.vue";

const {
  name = "",
  placeholder = "",
  icon = undefined,
  chipLabel = "Items",
  listTitle = undefined,
  debounce = false,
  separators = undefined,
  disabled = false,
} = defineProps<{
  /** Floating label of the single-value field. */
  name?: string
  placeholder?: string
  /** Leading icon of the field and of the chip state. None by default. */
  icon?: string
  /** Chip text before the count: "SKU/ASIN" reads "SKU/ASIN 12". */
  chipLabel?: string
  /** Title of the list editor. Defaults to `chipLabel`. */
  listTitle?: string
  /** As in `VInput`: `true` for the standard delay, or a delay in milliseconds. */
  debounce?: boolean | number
  /** Characters that split text into items. Defaults to new line, comma, semicolon and tab. */
  separators?: ReadonlyArray<string>
  /** Locks the field and the list button. A list already held is neither shown nor edited. */
  disabled?: boolean
}>();

// `[]` is empty, one item is a single typed value, two or more is a list.
const model = defineModel<string[]>({ required: true });

// muzakit's VFloating hands its content slot no `close`, so the editor is driven through the
// instance it exposes (design Decision 6).
const floatingEl = useTemplateRef<InstanceType<typeof VFloating>>("floating");

// The raw text while the field has focus. A typed `A1,` is one item, so the text cannot be
// rebuilt from the model without eating the separator under the cursor. `null` outside of focus.
const draft = ref<string | null>(null);

const isList = computed<boolean>(() => model.value.length > 1);
const inputText = computed<string>(() => draft.value ?? model.value[0] ?? "");
const delay = computed<number>(() =>
  typeof debounce === "number" ? debounce : debounce ? 800 : 0,
);
const editorTitle = computed<string>(() => listTitle ?? chipLabel);
const chipText = computed<string>(() => `${chipLabel} ${model.value.length}`);

// Debounce lives here, not in `VInput`: `VInput`'s debounced update cannot be flushed, and a blur
// inside the delay has to emit what was typed instead of dropping it.
let pendingTimer: ReturnType<typeof setTimeout> | null = null;
// Whether the editor was open when the pointer went down on the chip field, so a click that
// closed it (click outside) is not read as a request to open it again.
let editorWasOpen = false;

const isSameList = (a: ReadonlyArray<string>, b: ReadonlyArray<string>): boolean =>
  a.length === b.length && a.every((item, index) => item === b[index]);

const commit = (items: string[]) => {
  if (!isSameList(model.value, items)) model.value = items;
};

const cancelPending = () => {
  if (pendingTimer === null) return;

  clearTimeout(pendingTimer);
  pendingTimer = null;
};

const commitTyped = (text: string) => {
  pendingTimer = null;

  const { unique } = parseBulkList(text, separators);

  // Two or more items turn the field into the chip, which owns the text from here on.
  if (unique.length > 1) draft.value = null;

  commit(unique);
};

const onInput = (value: string | number | undefined) => {
  const text = String(value ?? "");

  draft.value = text;
  cancelPending();

  if (delay.value === 0) {
    commitTyped(text);
    return;
  }

  pendingTimer = setTimeout(() => commitTyped(text), delay.value);
};

const onClear = () => {
  cancelPending();
  draft.value = "";
  commit([]);
};

const onFocusOut = (event: FocusEvent) => {
  const next = event.relatedTarget;
  const field = event.currentTarget;

  // Focus moving to the field's own clear button is not leaving the field.
  if (next instanceof Node && field instanceof Node && field.contains(next)) return;
  if (draft.value === null) return;

  cancelPending();
  commit(parseBulkList(draft.value, separators).unique);
  draft.value = null;
};

const onPaste = (event: ClipboardEvent) => {
  const { unique } = parseBulkList(event.clipboardData?.getData("text") ?? "", separators);

  // A single pasted value behaves like typing it.
  if (unique.length < 2) return;

  event.preventDefault();
  cancelPending();
  draft.value = null;
  commit(unique);
};

const onChipClose = () => {
  cancelPending();
  draft.value = null;
  commit([]);
};

const closeEditor = () => {
  floatingEl.value?.close();
};

const onApply = (items: string[]) => {
  cancelPending();
  draft.value = null;
  commit(items);
  closeEditor();
};

const openEditor = () => {
  if (disabled) return;

  floatingEl.value?.open();
};

const onChipFieldPointerDown = () => {
  editorWasOpen = floatingEl.value?.isOpen ?? false;
};

const onChipFieldClick = () => {
  if (editorWasOpen) {
    editorWasOpen = false;
    return;
  }

  openEditor();
};

onBeforeUnmount(cancelPending);
</script>

<template>
  <div class="v-bulk-input">
    <div
      v-if="!isList"
      class="v-bulk-input__field"
      @focusout="onFocusOut"
      @paste.capture="onPaste"
    >
      <VInput
        :disabled
        :icon
        :model-value="inputText"
        :name
        :placeholder
        attached-end
        @clear="onClear"
        @update:model-value="onInput"
      />
    </div>

    <div
      v-else
      :aria-label="`${chipText}, edit list`"
      class="v-bulk-input__chip-field"
      role="button"
      tabindex="0"
      @click="onChipFieldClick"
      @keydown.enter.space.self.prevent="openEditor"
      @pointerdown="onChipFieldPointerDown"
    >
      <VIcon
        v-if="icon"
        :icon
        :size="15"
        class="v-bulk-input__icon"
      />
      <VChip
        :label="chipText"
        closable
        color="primary"
        size="sm"
        @close="onChipClose"
      />
    </div>

    <VFloating
      ref="floating"
      class="v-bulk-input__floating"
      content-class="v-bulk-input__popover"
      placement="bottom-right"
    >
      <template #trigger>
        <VButton
          :disabled
          :icon="isList ? 'lucide:pencil' : 'lucide:list'"
          :text="isList ? 'Edit' : 'List'"
          :variant="isList ? 'primary' : 'neutral'"
          class="v-bulk-input__button"
        />
      </template>

      <template #content>
        <VBulkInputEditor
          :items="model"
          :separators
          :title="editorTitle"
          @apply="onApply"
          @cancel="closeEditor"
        />
      </template>
    </VFloating>
  </div>
</template>

<style lang="scss" scoped>
@use "../../styles/components/inputs/vbulkinput.scss";
</style>

<!-- teleported: VFloating's wrapper lands in <body>, out of reach of the scoped block. The styled
     popover caps itself at 320px, too narrow for a list of identifiers, and it is anchored at its
     right edge, so it grows from there. -->
<style>
.v-floating-content.v-floating--styled.v-bulk-input__popover {
  width: 27.5rem;
  max-width: calc(100vw - 2rem);
  transform-origin: top right;
}
</style>
