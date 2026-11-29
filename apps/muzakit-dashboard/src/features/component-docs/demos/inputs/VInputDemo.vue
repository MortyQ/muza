<script lang="ts" setup>
import { ref } from "vue";

import { VInput } from "@muzakit/ui";

const email = ref("");
</script>

<template>
  <div class="max-w-sm">
    <VInput
      v-model="email"
      name="Email"
      required
    />
  </div>
  <p class="text-xs text-foreground-muted">
    A required field carries the marker after its floating label.
  </p>
</template>
