<script lang="ts" setup>
import { ref } from "vue";

import { VTable } from "@muzakit/ui";

import { salesColumns, salesData, salesTotal } from "./salesData";

const salesSort = ref([]);
</script>

<template>
  <VTable
    v-model:sort-state="salesSort"
    :columns="salesColumns"
    :data="salesData"
    :height="460"
    :sort="{ type: 'front', multiple: true }"
    :toolbar="{
      enabled: true,
      title: 'Sales Performance',
      subtitle: 'Q1 2026 · All regions',
      search: { placeholder: 'Search rows...' },
      actions: {
        refresh: true,
        resetSort: true,
        columnSetup: { key: 'demo_sales_cols', type: 'sessionStorage', allowReorder: true },
      },
    }"
    :total-row="salesTotal"
    :virtualized="false"
  />
</template>
