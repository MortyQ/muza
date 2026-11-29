<script lang="ts" setup>
import { ref } from "vue";

import { VTable, type MultiSelectConfig } from "@muzakit/ui";

import { brandTree, listingColumns, type ListingRow } from "./listings";

const DEPENDENT_SELECT = {
  enabled: true,
  selectionMode: "dependent",
  selectChildren: true,
  selectParent: true,
} as const satisfies MultiSelectConfig;

const selectedListings = ref<ListingRow[]>([]);
</script>

<template>
  <p class="text-base text-foreground-secondary">
    Leave the brands collapsed and tick the header checkbox: every channel listing beneath them
    is selected too. Selected: <code>{{ selectedListings.length }}</code>.
  </p>
  <VTable
    v-model:selected-rows="selectedListings"
    :columns="listingColumns"
    :data="brandTree"
    :height="280"
    :multi-select="DEPENDENT_SELECT"
    :virtualized="false"
    expand-mode="auto"
  />
</template>
