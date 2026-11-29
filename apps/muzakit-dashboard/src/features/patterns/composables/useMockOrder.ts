import { type MaybeRefOrGetter, toValue, watch } from "vue";

import { FAILING_ORDER_ID, MOCK_ORDER_DETAILS } from "../constants";
import type { OrderDetail, UseMockOrderReturn } from "../types";

import { useMockResource } from "./useMockResource";

const loadOrder = (id: number): OrderDetail => {
  if (id === FAILING_ORDER_ID) throw new Error(`Order ${id} could not be loaded.`);

  const order = MOCK_ORDER_DETAILS.find(detail => detail.id === id);
  if (!order) throw new Error(`Order ${id} does not exist.`);

  return order;
};

/**
 * One order by id. `data` keeps the last order while the next one loads, so the reader of this
 * composable decides what to show by comparing `data.id` with the id it asked for.
 * Only the latest request writes: a slow earlier one is dropped.
 */
export const useMockOrder = (id: MaybeRefOrGetter<number | null>): UseMockOrderReturn => {
  const { data, loading, error, run } = useMockResource<number, OrderDetail>(loadOrder);

  const refetch = async (): Promise<void> => {
    const current = toValue(id);
    if (current === null) return;
    await run(current);
  };

  // Conditional request: nothing runs until an id exists.
  watch(() => toValue(id), () => {
    void refetch();
  }, { immediate: true });

  return { data, loading, error, refetch };
};
