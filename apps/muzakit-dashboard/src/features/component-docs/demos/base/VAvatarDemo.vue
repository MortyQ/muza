<script lang="ts" setup>
import { VAvatar } from "@muzakit/ui";

const TEAM = ["Ada Lovelace", "Ada Lovelace", "Ada Lovelace", "Ada Lovelace"];
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <VAvatar
      name="Alice Johnson"
      size="xs"
    />
    <VAvatar
      name="Bob Martinez"
      size="sm"
    />
    <VAvatar
      name="Clara Kim"
      size="md"
      online
    />
    <VAvatar
      name="David Chen"
      size="lg"
    />
    <VAvatar
      name="Elena Vasquez"
      shape="square"
      size="xl"
    />
    <VAvatar size="lg" />
  </div>

  <div class="flex items-center gap-2">
    <VAvatar
      v-for="(name, index) in TEAM"
      :key="index"
      :name
      :tone="index"
    />
  </div>
</template>
