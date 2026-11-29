<script lang="ts" setup>
import { ref } from "vue";

import { VComposer } from "@muzakit/ui";

const reply = ref("");
const edited = ref("Thanks for the update, shipping Friday.");
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(20rem,1fr))] items-start gap-4">
    <VComposer
      v-model="reply"
      helper-text="Sent to the client thread."
      placeholder="Write a reply"
      submit-label="Send reply"
    />
    <VComposer
      v-model="edited"
      copyable
      initial-value="Thanks for the update, shipping Friday."
      open
      preview="Thanks for the update, shipping Friday."
    />
  </div>
  <p class="text-xs text-foreground-muted">
    It collapses to one row with a call to action and opens into a field. With an
    <code>initialValue</code> it marks the text as edited and offers Reset. Ctrl or Cmd+Enter
    sends, Esc collapses.
  </p>
</template>
