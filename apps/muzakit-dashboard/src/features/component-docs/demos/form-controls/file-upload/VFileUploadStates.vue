<script lang="ts" setup>
import { VFileUpload } from "@muzakit/ui";
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(20rem,1fr))] items-start gap-4">
    <VFileUpload disabled />
    <VFileUpload loading />
    <VFileUpload
      disabled
      variant="compact"
    />
    <VFileUpload
      loading
      variant="compact"
    />
  </div>
</template>
