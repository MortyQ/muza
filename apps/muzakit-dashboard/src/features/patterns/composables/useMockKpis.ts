import { type MaybeRefOrGetter, toValue, watch } from "vue";

import type { GranularityValue } from "@/shared/config/global-filter/filterRegistry";

import { MOCK_ORDERS } from "../constants";
import type { KpiData, KpiRangeParams, UseMockKpisReturn } from "../types";

import { useMockResource } from "./useMockResource";

const PERIOD_DAYS = { DAY: 1, WEEK: 7, MONTH: 30 } satisfies Record<GranularityValue, number>;
const DAY_MS = 86_400_000;

const computeKpis = ({ range, granularity }: KpiRangeParams): KpiData => {
  const [since, until] = range;
  const end = until.getTime() + DAY_MS;

  const inRange = MOCK_ORDERS.filter((order) => {
    const time = new Date(order.createdAt).getTime();
    return time >= since.getTime() && time < end;
  });
  const refunded = inRange.filter(order => order.status === "refunded").length;
  const revenue = inRange
    .filter(order => order.status !== "refunded")
    .reduce((sum, order) => sum + order.total, 0);
  const periods = Math.max(1, (end - since.getTime()) / DAY_MS / PERIOD_DAYS[granularity]);

  return {
    revenue,
    orders: inRange.length,
    averageOrder: inRange.length ? revenue / inRange.length : 0,
    refundRate: inRange.length ? refunded / inRange.length : 0,
    ordersPerPeriod: inRange.length / periods,
  };
};

export const useMockKpis = (
  range: MaybeRefOrGetter<KpiRangeParams["range"]>,
  granularity: MaybeRefOrGetter<KpiRangeParams["granularity"]>,
): UseMockKpisReturn => {
  const { data, loading, error, run } = useMockResource<KpiRangeParams, KpiData>(computeKpis);

  const refetch = (): Promise<void> => run({
    range: toValue(range),
    granularity: toValue(granularity),
  });

  // A read that follows its inputs; the latest run wins, so quick changes never interleave.
  watch([() => toValue(range), () => toValue(granularity)], () => {
    void refetch();
  }, { immediate: true });

  return { data, loading, error, refetch };
};
