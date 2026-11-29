<script lang="ts" setup generic="T">
import { computed, watch } from "vue";

import { useModal } from "../../composables/useModal";
import VIcon from "../base/VIcon.vue";
import { TABLE_FULLSCREEN_MODAL_ID } from "../table/composables/useTableFullScreen";

/**
 * A floating bar for acting on a multi-selection. It knows nothing about where the selection came
 * from: tables, card grids and lists use it the same way, and every domain-specific control goes
 * into the `actions` slot.
 *
 * With `VTable`: the table rebuilds the model from the rows it renders, so a selection made on one
 * page is dropped once a checkbox on another page is clicked. Pass `clearOn` (the page, the
 * filters) to make that deterministic.
 */
const { items = undefined, clearOn = undefined } = defineProps<{
  /**
   * Everything available for selection. Enables "Select all N"; without it the button is not
   * rendered, which is right whenever selecting beyond what is on screen is not supported.
   */
  items?: ReadonlyArray<T>
  /**
   * Any value whose change clears the selection: a page, a tab, a filter, or an array or object of
   * several. Compared by value (serialized), so a refetch returning an equal object keeps what
   * the user picked. Keep it JSON-serializable: `Set`, `Map`, functions and `undefined` are not.
   */
  clearOn?: unknown
}>();

const emit = defineEmits<{
  /** After the selection was cleared, by the clear button or by `clearOn`. */
  clear: []
}>();

defineSlots<{
  /** The caller's bulk actions. */
  actions?: () => unknown
}>();

// The fullscreen table panel is a body-level overlay at its registry z-index + 1. Read that one
// entry and sit above it, while staying below a modal opened afterwards. autoUnregister: false —
// the entry is shared app-wide, and this bar only reads it.
const { isOpen: tableFullscreen, zIndex: tableFullscreenZIndex } = useModal(
  TABLE_FULLSCREEN_MODAL_ID,
  false,
);

// Only the length is read and only [] is written: what a "row" is stays the caller's business.
const selected = defineModel<T[]>({ required: true });

const count = computed<number>(() => selected.value.length);
const isVisible = computed<boolean>(() => count.value > 0);
const selectableCount = computed<number | null>(() => items?.length ?? null);
const canSelectAll = computed<boolean>(
  () => selectableCount.value !== null && count.value < selectableCount.value,
);

const zIndex = computed<number>(() => (
  tableFullscreen.value ? tableFullscreenZIndex.value + 2 : 50
));

// Serialized rather than watched by reference: `:clear-on="[page, filter]"` builds a new array on
// every parent render. Stringifying also reads every field, so an in-place mutation is seen too.
const clearKey = computed<string>(() => JSON.stringify(clearOn ?? null));

const clear = () => {
  selected.value = [];
  emit("clear");
};

const onSelectAll = () => {
  if (!items) return;
  selected.value = [...items];
};

watch(clearKey, () => {
  // Nothing selected: no update and no `clear` on every navigation for a selection never made.
  if (!count.value) return;
  clear();
});
</script>

<template>
  <!-- Teleported so the bar shares a stacking context with the other body-level overlays: a
       transform on any layout ancestor would otherwise confine its z-index. The Transition sits
       inside the Teleport; wrapping a Teleport-rooted component from outside does not animate. -->
  <Teleport to="body">
    <Transition name="v-bulk-action-bar">
      <div
        v-if="isVisible"
        :style="{ '--v-bulk-action-bar-z': zIndex }"
        class="v-bulk-action-bar"
        role="region"
        aria-label="Bulk actions"
      >
        <div class="v-bulk-action-bar__count">
          <span class="v-bulk-action-bar__badge">{{ count }}</span>
          <span class="v-bulk-action-bar__label">selected</span>
        </div>

        <button
          v-if="canSelectAll"
          class="v-bulk-action-bar__select-all"
          type="button"
          @click="onSelectAll"
        >
          Select all {{ selectableCount }}
        </button>

        <div class="v-bulk-action-bar__divider" />

        <slot name="actions" />

        <button
          aria-label="Clear selection"
          class="v-bulk-action-bar__clear"
          type="button"
          @click="clear"
        >
          <VIcon
            :size="16"
            icon="lucide:x"
          />
        </button>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss" scoped>
@use "../../styles/components/overlay/vbulkactionbar.scss";
</style>
