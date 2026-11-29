import { onMounted } from "vue";

import { MOCK_ORDERS } from "../constants";
import type { OrderRow, UseMockOrdersReturn } from "../types";

import { useMockResource } from "./useMockResource";

export const useMockOrders = (): UseMockOrdersReturn => {
  const { data, loading, error, run } = useMockResource<void, OrderRow[]>(
    () => MOCK_ORDERS,
    true,
  );

  const refetch = (): Promise<void> => run();

  // `loading` starts true: the table is mounted already and carries its own wait.
  onMounted(refetch);

  return { data, loading, error, refetch };
};
