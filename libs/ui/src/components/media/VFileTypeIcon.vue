<script lang="ts" setup>
import { computed } from "vue";

import VIcon from "../base/VIcon.vue";

import { FILE_TYPE_BY_EXTENSION, FILE_TYPE_BY_KIND } from "./constants";
import type { FileCardKind, FileTypeConfig } from "./types";

const { filename, kind = "file", size = 24 } = defineProps<{
  /** The extension picks the icon and its colour. */
  filename: string
  /** Used when the extension is missing or unknown. */
  kind?: FileCardKind
  size?: number
}>();

const config = computed<FileTypeConfig>(() => {
  const dot = filename.lastIndexOf(".");
  const extension = dot === -1 ? "" : filename.slice(dot + 1).toLowerCase();

  return FILE_TYPE_BY_EXTENSION[extension] ?? FILE_TYPE_BY_KIND[kind];
});
</script>

<template>
  <span
    :class="`v-file-type-icon--${config.tone}`"
    class="v-file-type-icon"
  >
    <VIcon
      :icon="config.icon"
      :size
    />
  </span>
</template>

<style lang="scss" scoped>
@use "../../styles/components/media/vfiletypeicon.scss";
</style>
