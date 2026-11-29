<script lang="ts" setup>
import { VMeter } from "@muzakit/ui";
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-4">
    <VMeter
      :max="1024"
      pending
      :value="null"
    />
    <VMeter
      :max="1024"
      :value="null"
    />
    <VMeter
      goal="stay-under"
      :max="50"
      :value="61"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Pending is a measurement in flight and resolves. <code>null</code> is a value that could not
    be measured and does not. A value past the threshold on the wrong side shows the unmet state.
  </p>
</template>
