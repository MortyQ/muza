<script lang="ts" setup>
import type { ActionMenuItem } from "../../overlay/VActionMenu.types";
import VActionMenu from "../../overlay/VActionMenu.vue";

const { name, sizeLabel, extension, menuItems } = defineProps<{
  name: string
  sizeLabel: string
  extension: string
  menuItems: ReadonlyArray<ActionMenuItem>
}>();

defineSlots<{
  /** Replaces the built-in menu. */
  menu?: () => unknown
}>();
</script>

<template>
  <div class="v-file-card__footer">
    <div class="v-file-card__footer-row">
      <p
        :title="name"
        class="v-file-card__name"
      >
        {{ name }}
      </p>
      <slot name="menu">
        <VActionMenu
          v-if="menuItems.length"
          :items="menuItems"
          :label="`Actions for ${name}`"
        />
      </slot>
    </div>
    <div
      v-if="sizeLabel || extension"
      class="v-file-card__meta"
    >
      <span v-if="sizeLabel">{{ sizeLabel }}</span>
      <span
        v-if="sizeLabel && extension"
        aria-hidden="true"
        class="v-file-card__meta-dot"
      />
      <span v-if="extension">{{ extension }}</span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use "../../../styles/components/media/filecardfooter.scss";
</style>
