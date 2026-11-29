<script lang="ts" setup>
import { ref } from "vue";

import { useModal, VButton, VDrawer, VInput } from "@muzakit/ui";

const DRAWER_ID = "field-additions-demo-drawer";

const { open: openDrawer } = useModal(DRAWER_ID, false);

const search = ref("");
</script>

<template>
  <div class="flex gap-2">
    <VButton
      text="Drawer with subheader"
      variant="neutral"
      @click="openDrawer"
    />
  </div>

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
