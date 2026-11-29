<script lang="ts" setup>
import { VMeter } from "@muzakit/ui";
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-4">
    <VMeter
      goal="reach"
      hint="Below the threshold the provider stops caching the prefix."
      label="1,450 / 1,024 tokens"
      :max="1024"
      :value="1450"
    />
    <VMeter
      goal="reach"
      :max="1024"
      :value="600"
    />
    <VMeter
      goal="stay-under"
      label="38 GB of 50 GB"
      :max="50"
      :value="38"
    />
    <VMeter
      goal="stay-under"
      :max="50"
      :value="61"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    <code>reach</code> reads the threshold as a floor, <code>stay-under</code> as a ceiling.
    Without a <code>label</code> the text is <code>value / max</code>; a <code>hint</code> adds a
    tooltip on it.
  </p>
</template>
