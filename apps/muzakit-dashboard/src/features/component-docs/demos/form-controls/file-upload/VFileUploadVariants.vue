<script lang="ts" setup>
import { ref } from "vue";

import { VFileUpload } from "@muzakit/ui";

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
  <div class="grid grid-cols-[repeat(auto-fit,minmax(20rem,1fr))] items-start gap-4">
    <VFileUpload
      v-model="uploaded"
      :max-size="1024 * 1024"
      accept="image/*"
      multiple
      sub-label="Images up to 1 MB"
      @error="uploadError = $event"
    />
    <VFileUpload
      sub-label="Compact variant"
      variant="compact"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Files held: {{ uploaded.length }}. A file over <code>maxSize</code> is refused and reported
    through <code>error</code>.
  </p>
</template>
