<script lang="ts" setup>
import { VStat, VTag } from "@muzakit/ui";
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(10rem,1fr))] gap-4">
    <VStat
      label="Revenue"
      value="$12,400.00"
    />
    <VStat
      label="Failed syncs"
      tone="danger"
      value="14"
    />
    <VStat
      hint="vs. last month"
      label="Orders"
      value="1,284"
    />
    <VStat
      hint="vs. last month"
      label="This month"
      value="$9,120.00"
    >
      <template #chip>
        <VTag
          color="success"
          label="+8.2%"
          rounded
        />
      </template>
    </VStat>
  </div>
  <p class="text-xs text-foreground-muted">
    The <code>danger</code> tone is for a figure that is itself the problem, not for a negative
    delta. The <code>chip</code> slot holds a delta or a status beside the figure.
  </p>
</template>
