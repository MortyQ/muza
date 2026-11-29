<script lang="ts" setup>
import { ref } from "vue";

import { VTable, type ColumnPickerGroup, type TableHighlightState } from "@muzakit/ui";

import { salesColumns, salesData } from "./salesData";

const highlightState = ref<TableHighlightState | null>(null);

const pickerGroups: ColumnPickerGroup[] = [
  {
    key: "system",
    label: "System attributes",
    items: [
      { key: "region", label: "Region", icon: "sys" },
      { key: "product", label: "Product", icon: "text" },
      { key: "category", label: "Category", icon: "select" },
    ],
  },
  {
    key: "metrics",
    label: "Metrics",
    items: [
      { key: "units", label: "Units", icon: "number", sortable: true },
      { key: "revenue", label: "Revenue", icon: "number", sortable: true, format: { currency: "USD" } },
      { key: "margin", label: "Margin %", icon: "decimal", sortable: true, format: { percentage: { decimals: 1 } } },
    ],
  },
];
</script>

<template>
  <VTable
    v-model:highlight-state="highlightState"
    :columns="salesColumns"
    :data="salesData"
    :height="420"
    :toolbar="{
      enabled: true,
      title: 'Pinned cross',
      subtitle: 'Highlight, fullscreen and the column picker',
      actions: {
        columnSetup: { key: 'demo_hl_cols', type: 'sessionStorage' },
        columnPicker: { groups: pickerGroups, key: 'demo_hl_picker', type: 'sessionStorage' },
      },
    }"
    :virtualized="false"
    highlight
  />
  <p class="text-base text-foreground-secondary">
    Pinned: <code>{{ highlightState?.row?.rowId ?? "—" }}</code> ·
    <code>{{ highlightState?.column?.columnKey ?? "—" }}</code> ·
    cell <code>{{ highlightState?.cell?.formattedValue ?? "—" }}</code>
  </p>
</template>
