import { computed } from "vue";

import { storeToRefs } from "pinia";

import { useGlobalFiltersStore } from "@/shared/store/useGlobalFiltersStore";

import { GRANULARITY_UNIT, KPI_DEFINITIONS, REFUND_RATE_ALERT } from "../constants";
import type { KpiCardModel, KpiData, UseKpiCardsReturn } from "../types";

import { useMockKpis } from "./useMockKpis";

const NO_FIGURE = "—";

const money = (value: number): string =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const formatters: Record<keyof KpiData, (value: number) => string> = {
  revenue: money,
  orders: value => value.toLocaleString("en-US"),
  averageOrder: money,
  refundRate: value => `${(value * 100).toFixed(1)}%`,
  ordersPerPeriod: value => value.toFixed(1),
};

export const useKpiCards = (): UseKpiCardsReturn => {
  const { dateRange, granularity } = storeToRefs(useGlobalFiltersStore());
  const { data, loading } = useMockKpis(dateRange, granularity);

  const cards = computed<KpiCardModel[]>(() => KPI_DEFINITIONS.map(({ key, label, hint }) => {
    const figure = data.value?.[key];
    const unit = GRANULARITY_UNIT[granularity.value];

    return {
      key,
      label,
      value: figure === undefined ? NO_FIGURE : formatters[key](figure),
      hint: key === "orders" && data.value
        ? `${formatters.ordersPerPeriod(data.value.ordersPerPeriod)} per ${unit}`
        : hint,
      tone: key === "refundRate" && (figure ?? 0) > REFUND_RATE_ALERT ? "danger" : "default",
    };
  }));

  return { cards, loading };
};
