<script lang="ts" setup>
import { ref } from "vue";

import { VComposer, type VComposerStatus } from "@muzakit/ui";

const STATUSES: VComposerStatus[] = ["idle", "sending", "sent", "error"];

const text = ref("Draft reply");
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(20rem,1fr))] items-start gap-4">
    <div
      v-for="status in STATUSES"
      :key="status"
      class="flex flex-col gap-1"
    >
      <span class="text-xs text-foreground-muted">status: {{ status }}</span>
      <VComposer
        v-model="text"
        :open="status !== 'sent'"
        :status
        preview="Draft reply"
      />
    </div>
    <VComposer
      v-model="text"
      error="Write something before sending"
      open
    />
  </div>
  <p class="text-xs text-foreground-muted">
    <code>status</code> is the delivery state, owned by the caller's request, and is separate from
    a validation <code>error</code>, which sits under the field.
  </p>
</template>
