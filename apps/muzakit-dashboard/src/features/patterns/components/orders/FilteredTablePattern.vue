<script lang="ts" setup>
import {
  type Column, VBulkActionBar, VButton, VSelect, VTable, VTag, useToast,
} from "@muzakit/ui";

import { useOrdersTable } from "../../composables/useOrdersTable";
import {
  ORDERS_PAGE_SIZE, ORDERS_TABLE_HEIGHT, STATUS_OPTIONS, STATUS_PRESENTATION,
} from "../../constants";
import type { OrderRow } from "../../types";

const emit = defineEmits<{
  select: [id: number]
}>();

const toast = useToast();
const { search, status, selected, rows, total, loading, selectionKey } = useOrdersTable();

const columns: Column<OrderRow>[] = [
  { key: "id", label: "Order", width: "110px", sortable: true },
  { key: "customer", label: "Customer", width: "flex", sortable: true },
  { key: "status", label: "Status", width: "140px", sortable: true },
  { key: "createdAt", label: "Placed", width: "130px", sortable: true, format: { date: "short" } },
  {
    key: "total",
    label: "Total",
    width: "120px",
    align: "right",
    sortable: true,
    format: { currency: "USD" },
  },
];

const onExport = () => {
  toast.success(`Exported ${selected.value.length} orders`, "Sample data, nothing was sent.");
  selected.value = [];
};
</script>

<template>
  <div class="filtered-table">
    <VTable
      v-model:search="search"
      v-model:selected-rows="selected"
      :columns
      :data="rows"
      :height="ORDERS_TABLE_HEIGHT"
      :loading
      :multi-select="{ enabled: true }"
      :pagination="{ total, pageSize: ORDERS_PAGE_SIZE }"
      :sort="{ type: 'front' }"
      :toolbar="{ enabled: true, title: 'Orders', search: { placeholder: 'Search orders...' } }"
      @row-click="row => emit('select', row.id)"
    >
      <template #toolbar-filters>
        <div class="filtered-table__status">
          <VSelect
            v-model="status"
            :options="STATUS_OPTIONS"
            placeholder="All statuses"
          />
        </div>
      </template>

      <template #cell-status="{ row }">
        <VTag
          :color="STATUS_PRESENTATION[row.status].color"
          :label="STATUS_PRESENTATION[row.status].label"
          variant="outline"
        />
      </template>
    </VTable>

    <VBulkActionBar
      v-model="selected"
      :clear-on="selectionKey"
    >
      <template #actions>
        <VButton
          size="sm"
          text="Export"
          variant="neutral"
          @click="onExport"
        />
      </template>
    </VBulkActionBar>
  </div>
</template>

<style scoped>
.filtered-table {
  min-width: 0;
}

.filtered-table__status {
  width: 12rem;
  max-width: 100%;
}
</style>
