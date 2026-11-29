import type { ComputedRef, Ref } from "vue";

import type { ExpandableRow, TagColor } from "@muzakit/ui";

import type { GranularityValue } from "@/shared/config/global-filter/filterRegistry";

export type OrderStatus = "pending" | "paid" | "shipped" | "delivered" | "refunded";

/** A row of the orders table. Extends `ExpandableRow` so `Column<OrderRow>` fits VTable. */
export interface OrderRow extends ExpandableRow {
  id: number
  customer: string
  status: OrderStatus
  total: number
  createdAt: string
}

export interface OrderLine {
  sku: string
  name: string
  quantity: number
  price: number
}

export interface OrderDetail extends OrderRow {
  city: string
  note: string
  lines: OrderLine[]
}

/** A type alias, not an interface: VSelect options are `Record<string, unknown>`. */
export type StatusOption = {
  label: string
  value: OrderStatus
};

export interface StatusPresentation {
  label: string
  color: TagColor
}

export interface KpiData {
  revenue: number
  orders: number
  averageOrder: number
  /** 0–1 */
  refundRate: number
  ordersPerPeriod: number
}

export interface KpiDefinition {
  key: keyof KpiData
  label: string
  hint: string
}

export interface KpiCardModel {
  key: KpiDefinition["key"]
  label: string
  /** Already formatted; "—" while there is no figure yet. */
  value: string
  hint: string
  tone: "default" | "danger"
}

export type ReportDay = "mon" | "wed" | "fri";

export interface SettingsValues {
  storeName: string
  contactEmail: string
  notifications: boolean
  reportDay: ReportDay
}

export type ScreenState = "content" | "loading" | "empty" | "error";

export interface ActivityItem {
  id: number
  title: string
  meta: string
}

/** The shape of a `useApi` read, so a real wrapper replaces a mock by changing one file. */
export interface UseMockResourceReturn<T, P> {
  data: Ref<T | null>
  loading: Ref<boolean>
  error: Ref<Error | null>
  run: (params: P) => Promise<void>
}

export interface UseMockOrdersReturn {
  data: Ref<OrderRow[] | null>
  loading: Ref<boolean>
  error: Ref<Error | null>
  refetch: () => Promise<void>
}

export interface UseMockOrderReturn {
  data: Ref<OrderDetail | null>
  loading: Ref<boolean>
  error: Ref<Error | null>
  refetch: () => Promise<void>
}

export interface UseMockKpisReturn {
  data: Ref<KpiData | null>
  loading: Ref<boolean>
  error: Ref<Error | null>
  refetch: () => Promise<void>
}

export interface UseOrdersTableReturn {
  search: Ref<string>
  status: Ref<StatusOption | null>
  selected: Ref<OrderRow[]>
  rows: ComputedRef<OrderRow[]>
  total: ComputedRef<number>
  loading: Ref<boolean>
  error: Ref<Error | null>
  refetch: () => Promise<void>
  /** Changes when the page or a filter changes: whatever was selected no longer applies. */
  selectionKey: ComputedRef<unknown>
}

export type KpiRangeParams = {
  range: [Date, Date]
  granularity: GranularityValue
};

export interface UseKpiCardsReturn {
  cards: ComputedRef<KpiCardModel[]>
  loading: Ref<boolean>
}

export interface UseSettingsFormReturn {
  draft: Ref<SettingsValues>
  saving: Ref<boolean>
  isDirty: ComputedRef<boolean>
  isValid: ComputedRef<boolean>
  storeNameError: ComputedRef<string>
  contactEmailError: ComputedRef<string>
  save: () => Promise<void>
  cancel: () => void
}

export interface UseScreenStatesReturn {
  state: Ref<ScreenState>
  /** Shows loading for the mock delay, then lands on content. */
  reload: () => Promise<void>
}
