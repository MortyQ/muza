<script lang="ts" setup>
import PatternBlock from "../PatternBlock.vue";

import ScreenStatesPattern from "./ScreenStatesPattern.vue";
</script>

<template>
  <PatternBlock
    :built-from="['VSegmentedControl', 'VEmptyState', 'VInfoNotice', 'VSkeleton', 'VButton']"
    title="Screen states"
    when="One block as content, loading, empty or failed, each with a way forward."
  >
    <ScreenStatesPattern />
  </PatternBlock>
</template>
