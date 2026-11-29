<script lang="ts" setup>
import { ref } from "vue";

import { type FileCardAction, VFileCard, VFileTypeIcon } from "@muzakit/ui";

const PHOTO = "https://picsum.photos/seed/muzakit-card/800/1000";
const THUMB = "https://picsum.photos/seed/muzakit-card/40/50";

const FILES = ["brief.pdf", "prices.xlsx", "hero.png", "spot.mp4", "jingle.mp3", "assets.zip",
  "feed.json", "deploy.sh", "app.ts", "notes.xyz"];

const selected = ref(false);
const opened = ref("");

const ACTIONS: FileCardAction[] = [
  { id: "download", label: "Download", icon: "lucide:download", overlay: true, lightbox: true, onSelect: () => {} },
  { id: "delete", label: "Delete", icon: "lucide:trash-2", variant: "danger", onSelect: () => {} },
];
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap gap-3">
      <VFileTypeIcon
        v-for="file in FILES"
        :key="file"
        :filename="file"
      />
    </div>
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
  </div>
</template>
