<script lang="ts" setup>
import { VTable } from "@muzakit/ui";

import { flatListings, listingColumns } from "./listings";

</script>

<template>
  <p class="text-base text-foreground-secondary">
    Two-line cells at <code>rowHeight</code> 64. The header and the checkbox column keep the
    default row's size.
  </p>
  <VTable
    :columns="listingColumns"
    :data="flatListings.slice(0, 6)"
    :height="360"
    :multi-select="{ enabled: true }"
    :row-height="64"
    :virtualized="false"
  >
    <template #cell-name="{ row }">
      <div class="flex flex-col gap-0.5">
        <span>{{ row.name }}</span>
        <span class="text-xs leading-none text-foreground-muted">
          {{ row.channel }} · {{ row.status }}
        </span>
      </div>
    </template>
  </VTable>
</template>
