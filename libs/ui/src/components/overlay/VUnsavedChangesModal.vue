<script lang="ts" setup>
import { computed, useTemplateRef } from "vue";

import { useDialogFocus } from "../../composables/useDialogFocus";
import VButton from "../base/VButton.vue";
import VIcon from "../base/VIcon.vue";

import { useOverlayStack } from "./useOverlayStack";

export interface UnsavedChangesModalProps {
  open?: boolean
  title?: string
  description?: string
  /** The keep-editing button; it emits `cancel`. Core's naming, kept for compatibility. */
  confirmLabel?: string
  /** The destructive button; it emits `confirm`. */
  leaveLabel?: string
  /** Overrides the stacking order the modal registry gives it. */
  zIndex?: number
}

const {
  open = false,
  title = "Unsaved changes",
  description = "Leaving now will discard your changes. This cannot be undone.",
  confirmLabel = "Keep editing",
  leaveLabel = "Discard & leave",
  zIndex = undefined,
} = defineProps<UnsavedChangesModalProps>();

const emit = defineEmits<{
  /** Go through with leaving. */
  confirm: []
  /** Stay: the keep-editing button, the close button, Escape or the backdrop. */
  cancel: []
}>();

defineSlots<{
  /** Replaces the description text, for copy that needs markup. */
  description?: () => unknown
}>();

const { zIndex: stackZIndex } = useOverlayStack(() => open);

// Focus in on open, Tab kept inside, focus back to the opener on close.
const { trapTab } = useDialogFocus(() => open, useTemplateRef<HTMLDivElement>("dialog"));

const layer = computed<number>(() => zIndex ?? stackZIndex.value);
</script>

<template>
  <Teleport to="body">
    <Transition name="v-unsaved-changes-fade">
      <!-- `v-nav-guard__*` stays beside the block's own classes: NavigationGuardModal rendered
           this markup before it moved here, and consumers may still target those names. -->
      <div
        v-if="open"
        ref="dialog"
        :aria-label="title"
        :style="{ '--v-unsaved-changes-z': layer }"
        aria-modal="true"
        class="v-unsaved-changes__backdrop v-nav-guard__backdrop"
        role="dialog"
        tabindex="-1"
        @click.self="emit('cancel')"
        @keydown="trapTab"
        @keydown.esc="emit('cancel')"
      >
        <!-- `appear`: the card mounts together with this Transition, which would otherwise skip
             its enter phase and pop in. -->
        <Transition
          appear
          name="v-unsaved-changes-pop"
        >
          <div class="v-unsaved-changes__card v-nav-guard__card">
            <div class="v-unsaved-changes__accent" />

            <div class="v-unsaved-changes__body">
              <div class="v-unsaved-changes__head">
                <span class="v-unsaved-changes__badge">
                  <VIcon
                    :size="16"
                    icon="lucide:triangle-alert"
                  />
                </span>

                <div class="v-unsaved-changes__text">
                  <h2 class="v-unsaved-changes__title">
                    {{ title }}
                  </h2>
                  <div class="v-unsaved-changes__description">
                    <slot name="description">
                      {{ description }}
                    </slot>
                  </div>
                </div>

                <button
                  aria-label="Cancel and keep editing"
                  class="v-unsaved-changes__close"
                  type="button"
                  @click="emit('cancel')"
                >
                  <VIcon
                    :size="14"
                    icon="lucide:x"
                  />
                </button>
              </div>

              <div class="v-unsaved-changes__footer">
                <VButton
                  :text="leaveLabel"
                  variant="negative"
                  @click="emit('confirm')"
                />
                <VButton
                  :text="confirmLabel"
                  variant="primary"
                  @click="emit('cancel')"
                />
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss" scoped>
@use "../../styles/components/overlay/vunsavedchangesmodal.scss";
</style>
