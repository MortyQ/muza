<script lang="ts" setup>
import { computed } from "vue";

import VIcon from "../../base/VIcon.vue";
import VLoader from "../../feedback/VLoader.vue";
import VSkeleton from "../../feedback/VSkeleton.vue";
import type { FileCardKind } from "../types";
import VFileTypeIcon from "../VFileTypeIcon.vue";

import { useMediaLoadState } from "./useMediaLoadState";

const {
  name,
  typeName,
  kind,
  previewUrl,
  thumbnailUrl,
  canExpand,
  loading,
  typeLabel,
  typeIcon,
} = defineProps<{
  name: string
  /** Picks the type icon. */
  typeName: string
  kind: FileCardKind
  previewUrl: string | null
  thumbnailUrl: string | null
  canExpand: boolean
  loading: boolean
  typeLabel: string
  typeIcon: string
}>();

const emit = defineEmits<{
  /** The thumbnail was clicked: the card decides between the lightbox and `open`. */
  activate: []
}>();

// The URL the tile depends on: the full image, or a video's poster.
const { loaded, failed, onLoad, onError } = useMediaLoadState(
  () => (kind === "video" ? thumbnailUrl : previewUrl),
);

const showImage = computed<boolean>(() => kind === "image" && !!previewUrl && !failed.value);
const showVideoPoster = computed<boolean>(() => kind === "video" && !!thumbnailUrl && !failed.value);
const openLabel = computed<string>(() => (canExpand ? `View ${name} full size` : `Open ${name}`));
</script>

<template>
  <!-- The thumbnail is one button; the overlay's controls are its siblings, so no interactive
       element nests inside another. -->
  <button
    :aria-label="openLabel"
    class="v-file-card__open"
    type="button"
    @click="emit('activate')"
  >
    <span
      v-if="showImage"
      class="v-file-card__media"
    >
      <img
        v-if="thumbnailUrl"
        :src="thumbnailUrl"
        alt=""
        aria-hidden="true"
        class="v-file-card__blur"
      >
      <VSkeleton
        v-else
        class="v-file-card__skeleton"
        shape="block"
      />
      <img
        :alt="name"
        :class="{ 'v-file-card__img--loaded': loaded }"
        :src="previewUrl ?? undefined"
        class="v-file-card__img"
        height="200"
        loading="lazy"
        width="200"
        @error="onError"
        @load="onLoad"
      >
    </span>

    <template v-else-if="showVideoPoster">
      <span class="v-file-card__media">
        <img
          :alt="name"
          :src="thumbnailUrl ?? undefined"
          class="v-file-card__poster"
          @error="onError"
        >
      </span>
      <span class="v-file-card__play">
        <span class="v-file-card__play-glyph">
          <VIcon
            :size="16"
            icon="lucide:play"
          />
        </span>
      </span>
    </template>

    <span
      v-else
      class="v-file-card__placeholder"
    >
      <VFileTypeIcon
        :filename="typeName"
        :kind
        :size="40"
      />
    </span>
  </button>

  <span
    v-if="loading"
    class="v-file-card__loading"
  >
    <VLoader size="sm" />
  </span>

  <span
    v-if="typeLabel"
    class="v-file-card__chip"
  >
    <VIcon
      v-if="typeIcon"
      :icon="typeIcon"
      :size="10"
    />
    <span>{{ typeLabel }}</span>
  </span>
</template>

<style lang="scss" scoped>
@use "../../../styles/components/media/filecardthumbnail.scss";
</style>
