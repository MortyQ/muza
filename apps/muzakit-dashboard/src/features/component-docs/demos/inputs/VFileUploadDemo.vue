<script lang="ts" setup>
import { ref } from "vue";

import { DragNDrop, VFileUpload } from "@muzakit/ui";

const uploaded = ref<File[]>([]);
const uploadError = ref("");
</script>

<template>
  <p
    v-if="uploadError"
    class="text-base text-danger"
  >
    {{ uploadError }}
  </p>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-start gap-4">
    <DragNDrop
      :max-size="2 * 1024 * 1024"
      accept="image/*,.pdf"
      button
      multiple
      @error="uploadError = $event"
    />
    <div class="flex flex-col gap-3">
      <VFileUpload
        v-model="uploaded"
        accept="image/*"
        multiple
        @error="uploadError = $event"
      />
      <VFileUpload
        sub-label="Compact variant"
        variant="compact"
      />
    </div>
  </div>
</template>
