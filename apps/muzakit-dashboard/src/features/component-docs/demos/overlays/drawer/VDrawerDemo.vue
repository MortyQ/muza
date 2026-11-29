<script lang="ts" setup>
import { ref } from "vue";

import { useModal, VButton, VDrawer, VInput } from "@muzakit/ui";

const DRAWER_ID = "field-additions-demo-drawer";

const LEFT_DRAWER_ID = "field-additions-demo-drawer-left";

const { open: openDrawer } = useModal(DRAWER_ID, false);
const { open: openLeftDrawer } = useModal(LEFT_DRAWER_ID, false);

const search = ref("");
</script>

<template>
  <div class="flex gap-2">
    <VButton
      text="Drawer with subheader"
      variant="neutral"
      @click="openDrawer"
    />
    <VButton
      text="Left drawer"
      variant="neutral"
      @click="openLeftDrawer"
    />
  </div>

  <VDrawer
    :id="LEFT_DRAWER_ID"
    position="left"
    title="Filters"
    width="sm"
  >
    <p class="text-base text-foreground-secondary">
      A narrow left drawer, for navigation or filters.
    </p>
  </VDrawer>

  <VDrawer
    :id="DRAWER_ID"
    title="Products"
  >
    <template #subheader>
      <VInput
        v-model="search"
        name="Search"
        type="search"
      />
    </template>
    <p
      v-for="n in 60"
      :key="n"
      class="text-base text-foreground"
    >
      Product {{ n }}
    </p>
  </VDrawer>
</template>
