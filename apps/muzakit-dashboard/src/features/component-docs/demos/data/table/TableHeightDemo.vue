<script lang="ts" setup>
import { VTable, tableHeight } from "@muzakit/ui";

import { flatListings, listingColumns } from "./listings";

// The page chrome above this demo's table: topbar, page padding and the section's heading.
const FILL_OFFSET = 240;
</script>

<template>
  <p class="text-base text-foreground-secondary">
    <code>tableHeight({{ FILL_OFFSET }}, { toolbar: true, pagination: true })</code> =
    <code>{{ tableHeight(FILL_OFFSET, { toolbar: true, pagination: true }) }}</code>: the table,
    its toolbar and its pagination bar fill the viewport below the page chrome.
  </p>
  <VTable
    :columns="listingColumns"
    :data="flatListings"
    :height="tableHeight(FILL_OFFSET, { toolbar: true, pagination: true })"
    :pagination="{ total: flatListings.length, pageSize: 25 }"
    :toolbar="{ enabled: true, title: 'All listings', actions: { refresh: true } }"
  />
</template>
