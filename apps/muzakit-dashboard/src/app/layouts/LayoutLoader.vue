<script lang="ts" setup>
import { VPageLoader } from "@muzakit/ui";

import { SIGN_IN_LOADER, START_LOADER_EYEBROW } from "./constants";
</script>

<template>
  <VPageLoader
    :eyebrow="START_LOADER_EYEBROW"
    :title="SIGN_IN_LOADER.title"
    :description="SIGN_IN_LOADER.description"
    placement="window"
  />
</template>
