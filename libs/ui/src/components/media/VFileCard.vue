<script lang="ts" setup>
import { computed, ref } from "vue";

import { formatFileSize, getFileExtension } from "@muzakit/utils";

import VIcon from "../base/VIcon.vue";
import VCard from "../layout/VCard.vue";
import VLightbox from "../overlay/VLightbox.vue";

import FileCardFooter from "./file-card/FileCardFooter.vue";
import FileCardOverlay from "./file-card/FileCardOverlay.vue";
import FileCardThumbnail from "./file-card/FileCardThumbnail.vue";
import { useFileCardActions } from "./file-card/useFileCardActions";
import type { FileCardAction, FileCardKind } from "./types";

const {
  name,
  filename = undefined,
  previewUrl = null,
  thumbnailUrl = null,
  kind = "file",
  size = null,
  typeLabel = "",
  typeIcon = "",
  private: isPrivate = false,
  selectable = false,
  selected = false,
  loading = false,
  actions = [],
  expandable = true,
  linkUrl = null,
} = defineProps<{
  /** The title in the footer. */
  name: string
  /** Picks the type icon and the extension in the footer; the name when omitted. */
  filename?: string
  /** The full image or video; what the lightbox shows. */
  previewUrl?: string | null
  /** A small version, blurred under the full image while it loads; the poster for a video. */
  thumbnailUrl?: string | null
  kind?: FileCardKind
  /** In bytes; shown in the footer, and nothing when it is missing. */
  size?: number | null
  /** The chip at the thumbnail's bottom right; no chip without it. */
  typeLabel?: string
  typeIcon?: string
  /** Shows the lock mark. */
  private?: boolean
  selectable?: boolean
  selected?: boolean
  /** Shades the thumbnail with a loader, e.g. while the file downloads. */
  loading?: boolean
  /** The card's actions; each says where it appears (overlay, menu, lightbox). */
  actions?: ReadonlyArray<FileCardAction>
  /** Adds "View full size" (images, videos), and makes a thumbnail click open the lightbox. */
  expandable?: boolean
  /** Adds "Copy link" to the overlay, the menu and the lightbox. */
  linkUrl?: string | null
}>();

const emit = defineEmits<{
  /** The thumbnail was clicked on a card that cannot expand (a document, or `expandable` off). */
  open: []
  "toggle-select": []
}>();

defineSlots<{
  /** Replaces the built-in footer menu. */
  menu?: () => unknown
}>();

const { canExpand, overlayActions, menuItems, lightboxActions } = useFileCardActions({
  kind: () => kind,
  previewUrl: () => previewUrl,
  linkUrl: () => linkUrl,
  expandable: () => expandable,
  actions: () => actions,
  openLightbox: () => {
    lightboxOpen.value = true;
  },
});

const lightboxOpen = ref(false);

const typeName = computed<string>(() => filename ?? name);
const extension = computed<string>(() => getFileExtension(typeName.value).toUpperCase());
const sizeLabel = computed<string>(() => (size === null ? "" : formatFileSize(size, { decimals: 1 })));

const onThumbnail = () => {
  if (canExpand.value) lightboxOpen.value = true;
  else emit("open");
};

const onLightboxAction = (action: FileCardAction) => {
  if (action.closesLightbox) lightboxOpen.value = false;
  action.onSelect();
};
</script>

<template>
  <VCard
    :aria-busy="loading"
    :class="{ 'v-file-card--selected': selected }"
    class="v-file-card"
    padding="none"
  >
    <div class="v-file-card__thumb">
      <FileCardThumbnail
        :can-expand
        :kind
        :loading
        :name
        :preview-url
        :thumbnail-url
        :type-icon
        :type-label
        :type-name
        @activate="onThumbnail"
      />
      <FileCardOverlay
        :actions="overlayActions"
        :is-private
        :name
        :selectable
        :selected
        @toggle-select="emit('toggle-select')"
      />
    </div>

    <VLightbox
      v-if="canExpand"
      v-model:open="lightboxOpen"
      :alt="name"
      :kind="kind === 'video' ? 'video' : 'image'"
      :poster="thumbnailUrl"
      :src="previewUrl"
      :title="name"
    >
      <template
        v-if="lightboxActions.length"
        #actions
      >
        <button
          v-for="action in lightboxActions"
          :key="action.id"
          :aria-label="action.label"
          :data-variant="action.variant"
          :title="action.label"
          type="button"
          @click="onLightboxAction(action)"
        >
          <VIcon
            :icon="action.icon"
            :size="24"
          />
        </button>
      </template>
    </VLightbox>

    <FileCardFooter
      :extension
      :menu-items
      :name
      :size-label
    >
      <template
        v-if="$slots.menu"
        #menu
      >
        <slot name="menu" />
      </template>
    </FileCardFooter>
  </VCard>
</template>

<style lang="scss" scoped>
@use "../../styles/components/media/vfilecard.scss";
</style>
