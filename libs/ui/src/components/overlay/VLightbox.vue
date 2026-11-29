<script lang="ts" setup>
import { computed, onWatcherCleanup, ref, useTemplateRef, watch } from "vue";

import { useDialogFocus } from "../../composables/useDialogFocus";
import VIcon from "../base/VIcon.vue";

import { useOverlayStack } from "./useOverlayStack";

const { src, kind = "image", title = "", alt = "", poster = null } = defineProps<{
  /** The full-size image or video; nothing is shown while it is null. */
  src: string | null
  kind?: "image" | "video"
  /** The caption and the dialog's accessible name. */
  title?: string
  alt?: string
  /** The poster shown before a video starts. */
  poster?: string | null
}>();

defineSlots<{
  /** Buttons in the column beside the media, e.g. Download. */
  actions?: () => unknown
}>();

// The model comes before the composables that read it: they evaluate it at setup.
const open = defineModel<boolean>("open", { default: false });

const isShown = computed<boolean>(() => open.value && !!src);

const { zIndex } = useOverlayStack(isShown);

// Focus in on open, Tab kept inside, focus back to the opener on close.
const { trapTab } = useDialogFocus(isShown, useTemplateRef<HTMLElement>("dialog"));

// The src that loaded / failed rather than flags: a new src starts fresh with no reset.
const loadedSrc = ref<string | null>(null);
const failedSrc = ref<string | null>(null);

const isVideo = computed<boolean>(() => kind === "video");
const mediaLoaded = computed<boolean>(() => loadedSrc.value === src);
const mediaFailed = computed<boolean>(() => failedSrc.value === src);
const label = computed<string>(() => title || (isVideo.value ? "Video preview" : "Image preview"));
const failedMessage = computed<string>(() =>
  isVideo.value ? "This video can't be played here." : "This image can't be shown here.",
);

const close = () => {
  open.value = false;
};

const onLoad = () => {
  loadedSrc.value = src;
};

const onError = () => {
  failedSrc.value = src;
};

// Escape is heard document-wide while open, so it works even after a click on the video moved
// focus into the browser's own controls.
watch(open, (isOpen) => {
  if (!isOpen) return;

  const onKeydown = (event: KeyboardEvent) => {
    if (event.key === "Escape") close();
  };

  document.addEventListener("keydown", onKeydown);
  onWatcherCleanup(() => document.removeEventListener("keydown", onKeydown));
}, { immediate: true });
</script>

<template>
  <Teleport to="body">
    <Transition name="v-lightbox">
      <div
        v-if="isShown"
        ref="dialog"
        :aria-label="label"
        :style="{ '--v-lightbox-z': zIndex }"
        aria-modal="true"
        class="v-lightbox"
        role="dialog"
        tabindex="-1"
        @click="close"
        @keydown="trapTab"
      >
        <div
          class="v-lightbox__content"
          @click.stop
        >
          <div class="v-lightbox__main">
            <div class="v-lightbox__frame">
              <div
                v-if="!isVideo && !mediaLoaded && !mediaFailed"
                class="v-lightbox__loader"
              >
                <VIcon
                  :size="28"
                  loading
                />
              </div>
              <p
                v-if="mediaFailed"
                class="v-lightbox__error"
              >
                {{ failedMessage }} Download it to view.
              </p>
              <video
                v-else-if="isVideo"
                :poster="poster ?? undefined"
                :src="src ?? undefined"
                autoplay
                class="v-lightbox__media v-lightbox__media--loaded"
                controls
                playsinline
                @error="onError"
              />
              <img
                v-else
                :alt="alt || title"
                :class="{ 'v-lightbox__media--loaded': mediaLoaded }"
                :src="src ?? undefined"
                class="v-lightbox__media"
                @error="onError"
                @load="onLoad"
              >
            </div>

            <p
              v-if="title"
              class="v-lightbox__caption"
            >
              {{ title }}
            </p>
          </div>

          <div
            v-if="$slots.actions"
            class="v-lightbox__actions"
          >
            <slot name="actions" />
          </div>
        </div>

        <button
          aria-label="Close preview"
          class="v-lightbox__close"
          type="button"
          @click.stop="close"
        >
          <VIcon
            :size="18"
            icon="lucide:x"
          />
        </button>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss" scoped>
@use "../../styles/components/overlay/vlightbox.scss";
</style>
