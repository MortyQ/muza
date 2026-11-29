<script lang="ts" setup>
import { ref } from "vue";

import { VFileCard, type FileCardAction } from "@muzakit/ui";

const PHOTO = "https://picsum.photos/seed/muzakit-card/800/1000";
const THUMB = "https://picsum.photos/seed/muzakit-card/40/50";

const selected = ref(false);
const opened = ref("");

const ACTIONS: FileCardAction[] = [
  { id: "download", label: "Download", icon: "lucide:download", overlay: true, lightbox: true, onSelect: () => {} },
  { id: "delete", label: "Delete", icon: "lucide:trash-2", variant: "danger", onSelect: () => {} },
];
</script>

<template>
  <div class="grid grid-cols-2 gap-4 sm:grid-cols-4">
    <VFileCard
      :actions="ACTIONS"
      :preview-url="PHOTO"
      :selected
      :size="482113"
      :thumbnail-url="THUMB"
      filename="hero.jpg"
      kind="image"
      link-url="https://example.com/hero.jpg"
      name="Hero, front"
      selectable
      type-label="Photo"
      @toggle-select="selected = !selected"
    />
    <VFileCard
      :size="1048576"
      :thumbnail-url="THUMB"
      kind="video"
      name="Spot.mp4"
      preview-url="https://example.com/spot.mp4"
    />
    <VFileCard
      :actions="ACTIONS"
      :size="20480"
      name="Brief.pdf"
      private
      @open="opened = 'Brief.pdf'"
    />
    <VFileCard
      loading
      name="Export.zip"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Opened: {{ opened || "nothing yet" }}
  </p>
</template>
