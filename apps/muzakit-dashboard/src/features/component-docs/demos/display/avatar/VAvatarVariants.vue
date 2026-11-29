<script lang="ts" setup>
import { VAvatar } from "@muzakit/ui";

const PICTURE = "data:image/svg+xml;utf8,"
  + encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'>"
    + "<rect width='80' height='80' fill='steelblue'/>"
    + "<circle cx='40' cy='32' r='14' fill='whitesmoke'/>"
    + "<rect x='14' y='52' width='52' height='40' rx='20' fill='whitesmoke'/></svg>",
  );

const TEAM = ["Ada Lovelace", "Ada Lovelace", "Ada Lovelace", "Ada Lovelace"];
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <VAvatar name="Alice Johnson" />
    <VAvatar name="Bob" />
    <VAvatar />
    <VAvatar
      alt="Sample portrait"
      :avatar="PICTURE"
      name="Clara Kim"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Two initials from a full name, two letters from a single word, <code>?</code> with no name.
    A picture replaces the initials, and falls back to them if it fails to load.
  </p>

  <div class="flex flex-wrap items-center gap-3">
    <VAvatar
      name="Elena Vasquez"
      shape="circle"
    />
    <VAvatar
      name="Elena Vasquez"
      shape="square"
    />
    <VAvatar
      name="Clara Kim"
      online
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Circle is the default shape. <code>online</code> adds the status dot.
  </p>

  <div class="flex flex-wrap items-center gap-3">
    <VAvatar name="Alice Johnson" />
    <VAvatar name="Bob Martinez" />
    <VAvatar name="David Chen" />
    <VAvatar name="Elena Vasquez" />
  </div>
  <div class="flex flex-wrap items-center gap-2">
    <VAvatar
      v-for="(name, index) in TEAM"
      :key="index"
      :name
      :tone="index"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    The tone is hashed from the name, so one person always gets one colour. In a list where
    neighbours must differ, pass <code>tone</code> yourself: the same name above, tones 0 to 3.
  </p>
</template>
