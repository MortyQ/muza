<script lang="ts" setup>
import { ref } from "vue";

import { DragNDrop } from "@muzakit/ui";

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
    <DragNDrop @error="uploadError = $event" />
    <DragNDrop
      :max-size="2 * 1024 * 1024"
      accept="image/*,.pdf"
      button
      multiple
      @error="uploadError = $event"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Single file, and several with an accepted-type list, a 2 MB limit per file and a submit button
    under the list.
  </p>
</template>
