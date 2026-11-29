<script lang="ts" setup>
import PatternBlock from "../PatternBlock.vue";

import SettingsFormPattern from "./SettingsFormPattern.vue";
</script>

<template>
  <PatternBlock
    :built-from="[
      'VInput', 'VSwitch', 'VSegmentedControl', 'VButton', 'NavigationGuardModal', 'VToaster',
    ]"
    title="Settings form"
    when="Edits the reader can back out of: Save and Cancel wake only when something changed."
  >
    <SettingsFormPattern />
  </PatternBlock>
</template>
