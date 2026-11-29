<script lang="ts" setup>
import { ref } from "vue";

import { VButton, VIcon, VLightbox } from "@muzakit/ui";

const PHOTO = "https://picsum.photos/seed/muzakit/1200/900";

const open = ref(false);
</script>

<template>
  <div class="flex items-center gap-3">
    <VButton
      text="Open preview"
      variant="neutral"
      @click="open = true"
    />
    <VLightbox
      v-model:open="open"
      :src="PHOTO"
      title="Studio shot, front"
    >
      <template #actions>
        <button
          aria-label="Download"
          type="button"
        >
          <VIcon
            :size="24"
            icon="lucide:download"
          />
        </button>
        <button
          aria-label="Edit"
          data-variant="warning"
          type="button"
          @click="open = false"
        >
          <VIcon
            :size="24"
            icon="lucide:pencil"
          />
        </button>
      </template>
    </VLightbox>
  </div>
</template>
