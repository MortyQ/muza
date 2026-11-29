<script lang="ts" setup>
import { computed, ref } from "vue";

import { VButton, VTable } from "@muzakit/ui";

import { flatListings, listingColumns, type ListingRow } from "./listings";

const statusFilter = ref<ListingRow["status"] | null>(null);

const filteredListings = computed<ListingRow[]>(() => flatListings
  .filter(row => statusFilter.value === null || row.status === statusFilter.value));
</script>

<template>
  <p class="text-base text-foreground-secondary">
    The search column stops at 280px, so the <code>toolbar-filters</code> slot sits right next
    to it. In a toolbar 500px wide or narrower the search takes the full row.
  </p>
  <VTable
    :columns="listingColumns"
    :data="filteredListings"
    :height="280"
    :toolbar="{ enabled: true, title: 'Listings', search: { placeholder: 'Search listings...' } }"
    :virtualized="false"
  >
    <template #toolbar-filters>
      <div class="flex flex-wrap gap-3">
        <VButton
          :variant="statusFilter === null ? 'primary' : 'neutral'"
          text="All"
          @click="statusFilter = null"
        />
        <VButton
          v-for="status in (['Live', 'Paused'] as const)"
          :key="status"
          :text="status"
          :variant="statusFilter === status ? 'primary' : 'neutral'"
          @click="statusFilter = status"
        />
      </div>
    </template>
  </VTable>
</template>
