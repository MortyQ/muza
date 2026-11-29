import { computed, ref } from "vue";

import { storeToRefs } from "pinia";

import { useTablePage } from "@muzakit/ui";

import { useGlobalFiltersStore } from "@/shared/store/useGlobalFiltersStore";

import { ORDERS_PAGE_SIZE } from "../constants";
import type { OrderRow, StatusOption, UseOrdersTableReturn } from "../types";

import { useMockOrders } from "./useMockOrders";

const DAY_MS = 86_400_000;

export const useOrdersTable = (): UseOrdersTableReturn => {
  const { data, loading, error, refetch } = useMockOrders();
  const { dateRange } = storeToRefs(useGlobalFiltersStore());

  const search = ref("");
  const status = ref<StatusOption | null>(null);
  const selected = ref<OrderRow[]>([]);

  // Every input that narrows the list returns the table to page 1; VTable writes clicks back.
  const page = useTablePage([search, status, dateRange]);

  const filtered = computed<OrderRow[]>(() => {
    const query = search.value.trim().toLowerCase();
    const since = dateRange.value[0].getTime();
    const until = dateRange.value[1].getTime() + DAY_MS;

    return (data.value ?? []).filter((order) => {
      const time = new Date(order.createdAt).getTime();
      const matchesQuery = !query
        || order.customer.toLowerCase().includes(query)
        || String(order.id).includes(query);

      return matchesQuery
        && (status.value === null || order.status === status.value.value)
        && time >= since && time < until;
    });
  });

  const total = computed<number>(() => filtered.value.length);

  const rows = computed<OrderRow[]>(() => {
    const start = (page.value - 1) * ORDERS_PAGE_SIZE;
    return filtered.value.slice(start, start + ORDERS_PAGE_SIZE);
  });

  const selectionKey = computed<unknown>(() => [
    page.value, search.value, status.value?.value ?? null, dateRange.value,
  ]);

  return { search, status, selected, rows, total, loading, error, refetch, selectionKey };
};
