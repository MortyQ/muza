<script lang="ts" setup>
import { ref } from "vue";

import { VSegmentedControl, type SegmentOption } from "@muzakit/ui";

const CHANNELS: SegmentOption<string>[] = [
  "Amazon", "Walmart", "Target", "TikTok Shop", "Shopify", "eBay", "Etsy", "Wayfair",
].map(label => ({ label, value: label }));

const channel = ref("Wayfair");
</script>

<template>
  <div class="max-w-sm">
    <VSegmentedControl
      v-model="channel"
      :options="CHANNELS"
      wrap
    />
  </div>
</template>
