<script lang="ts" setup>
import { ref } from "vue";

import { VButton, VPageLoader } from "@muzakit/ui";

const TITLES = ["Signing you in", "Loading your filters", "Preparing the report"];

const loading = ref(true);
const titleIndex = ref(0);

const reload = () => {
  loading.value = false;
  setTimeout(() => {
    loading.value = true;
  }, 50);
};

const nextTitle = () => {
  titleIndex.value = (titleIndex.value + 1) % TITLES.length;
};
</script>

<template>
  <div class="flex flex-col gap-3">
    <div class="flex gap-2">
      <VButton
        text="Remount"
        variant="neutral"
        @click="reload"
      />
      <VButton
        text="Change title"
        variant="neutral"
        @click="nextTitle"
      />
    </div>
    <p class="text-xs text-foreground-muted">
      Holds for 150ms before it shows; a remount within 200ms of the last one continues the same
      frame instead of starting over.
    </p>
    <div class="flex h-96 rounded-xl border border-border bg-background">
      <VPageLoader
        v-if="loading"
        :title="TITLES[titleIndex]"
        description="This usually takes a second."
        eyebrow="Insights"
      />
    </div>
  </div>
</template>
