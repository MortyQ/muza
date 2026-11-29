<script lang="ts" setup>
import VIcon from "../../base/VIcon.vue";
import type { FileCardAction } from "../types";

const { name, actions, selectable, selected, isPrivate } = defineProps<{
  name: string
  actions: ReadonlyArray<FileCardAction>
  selectable: boolean
  selected: boolean
  isPrivate: boolean
}>();

const emit = defineEmits<{
  "toggle-select": []
}>();
</script>

<template>
  <div
    v-if="actions.length"
    class="v-file-card__overlay"
  >
    <button
      v-for="action in actions"
      :key="action.id"
      :aria-label="action.label"
      :class="{ 'v-file-card__action--danger': action.variant === 'danger' }"
      :title="action.label"
      class="v-file-card__action"
      type="button"
      @click="action.onSelect()"
    >
      <VIcon
        :icon="action.icon"
        :size="14"
      />
    </button>
  </div>

  <button
    v-if="selectable"
    :aria-checked="selected"
    :aria-label="selected ? `Deselect ${name}` : `Select ${name}`"
    :class="{ 'v-file-card__checkbox--checked': selected }"
    class="v-file-card__checkbox"
    role="checkbox"
    type="button"
    @click="emit('toggle-select')"
  >
    <span class="v-file-card__checkbox-box">
      <VIcon
        v-if="selected"
        :size="12"
        icon="lucide:check"
      />
    </span>
  </button>

  <span
    v-if="isPrivate"
    aria-label="Private"
    class="v-file-card__private"
    role="img"
    title="Private"
  >
    <VIcon
      :size="13"
      icon="lucide:lock"
    />
  </span>
</template>

<style lang="scss" scoped>
@use "../../../styles/components/media/filecardoverlay.scss";
</style>
