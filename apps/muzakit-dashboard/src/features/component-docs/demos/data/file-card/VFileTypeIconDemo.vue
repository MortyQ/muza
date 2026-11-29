<script lang="ts" setup>
import { VFileTypeIcon } from "@muzakit/ui";

const FILES = ["brief.pdf", "prices.xlsx", "hero.png", "spot.mp4", "jingle.mp3", "assets.zip",
  "feed.json", "deploy.sh", "app.ts", "notes.xyz"];
</script>

<template>
  <div class="flex flex-wrap gap-3">
    <VFileTypeIcon
      v-for="file in FILES"
      :key="file"
      :filename="file"
    />
  </div>
</template>
