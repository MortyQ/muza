<script setup lang="ts">
import { computed } from "vue";

import { WORKSPACE_TILE_TONES, type WorkspaceTileTone } from "../../constants";

const { initials, tile, size = "md" } = defineProps<{
  initials: string
  /** Index in the flattened visible list; picks the identity tone */
  tile: number
  size?: "sm" | "md" | "lg"
}>();

const tone = computed<WorkspaceTileTone>(() =>
  WORKSPACE_TILE_TONES[tile % WORKSPACE_TILE_TONES.length] ?? "primary");
</script>

<template>
  <span
    :class="[`v-workspace-context__tile--${size}`, `v-workspace-context__tile--${tone}`]"
    class="v-workspace-context__tile"
  >
    {{ initials }}
  </span>
</template>

<style lang="scss" scoped>
@use "../../../../styles/components/navigation-sidebar/workspace-context/tile";
</style>
