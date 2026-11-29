<script lang="ts" setup>
import { useClipboard } from "@vueuse/core";

import VTooltip from "../overlay/VTooltip.vue";

import VIcon from "./VIcon.vue";

const { value, label = "value", size = 16 } = defineProps<{
  /** Text written to the clipboard. */
  value: string
  /** What is being copied — shown as "Copy <label>" in the tooltip and the aria-label. */
  label?: string
  /** Icon size in px. */
  size?: number
}>();

const { copy, copied, isSupported } = useClipboard({ source: () => value, copiedDuring: 1500 });
</script>

<template>
  <VTooltip
    v-if="isSupported"
    :text="copied ? 'Copied!' : `Copy ${label}`"
    placement="top"
  >
    <button
      :aria-label="`Copy ${label}`"
      :class="{ 'v-copy-button--copied': copied }"
      class="v-copy-button"
      type="button"
      @click.stop="copy()"
    >
      <VIcon
        :icon="copied ? 'lucide:check' : 'lucide:copy'"
        :size
        class="v-copy-button__icon"
      />
    </button>
  </VTooltip>
</template>

<style lang="scss" scoped>
@use "../../styles/components/base/vcopybutton.scss";
</style>
