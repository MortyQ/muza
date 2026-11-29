import type { SegmentOption } from "@muzakit/ui";

import type { GranularityValue } from "@/shared/config/global-filter/filterRegistry";

import type {
  ActivityItem, KpiDefinition, OrderDetail, OrderLine, OrderRow, OrderStatus, ReportDay,
  ScreenState, SettingsValues, StatusOption, StatusPresentation,
} from "./types";

export const ORDER_DRAWER_ID = "patterns-order-drawer";

export const ORDERS_PAGE_SIZE = 10;

// VTable's default row height, which its header also takes. The table is sized to one page of
// rows plus the header, so a full page ends at the pager instead of above a 600px default body.
export const ORDERS_ROW_HEIGHT = 40;
export const ORDERS_TABLE_HEIGHT = (ORDERS_PAGE_SIZE + 1) * ORDERS_ROW_HEIGHT;

/** This order never loads, so the drawer's error branch can be seen without breaking the rest. */
export const FAILING_ORDER_ID = 1007;

/** A refund rate above this reads as a problem on the KPI row. */
export const REFUND_RATE_ALERT = 0.08;

export const STATUS_PRESENTATION: Record<OrderStatus, StatusPresentation> = {
  pending: { label: "Pending", color: "warning" },
  paid: { label: "Paid", color: "info" },
  shipped: { label: "Shipped", color: "primary" },
  delivered: { label: "Delivered", color: "success" },
  refunded: { label: "Refunded", color: "danger" },
};

const STATUS_ORDER: OrderStatus[] = ["pending", "paid", "shipped", "delivered", "refunded"];

export const STATUS_OPTIONS: StatusOption[] = STATUS_ORDER.map(value => ({
  value,
  label: STATUS_PRESENTATION[value].label,
}));

export const KPI_DEFINITIONS: KpiDefinition[] = [
  { key: "revenue", label: "Revenue", hint: "Refunded orders excluded" },
  { key: "orders", label: "Orders", hint: "In the selected range" },
  { key: "averageOrder", label: "Average order", hint: "Revenue per order" },
  {
    key: "refundRate",
    label: "Refund rate",
    hint: `Flagged above ${Math.round(REFUND_RATE_ALERT * 100)}%`,
  },
];

export const GRANULARITY_UNIT: Record<GranularityValue, string> = {
  DAY: "day",
  WEEK: "week",
  MONTH: "month",
};

export const DEFAULT_SETTINGS: SettingsValues = {
  storeName: "Fernhill Market",
  contactEmail: "orders@fernhill.example",
  notifications: true,
  reportDay: "mon",
};

export const REPORT_DAY_OPTIONS: SegmentOption<ReportDay>[] = [
  { label: "Monday", value: "mon" },
  { label: "Wednesday", value: "wed" },
  { label: "Friday", value: "fri" },
];

export const SCREEN_STATE_OPTIONS: SegmentOption<ScreenState>[] = [
  { label: "Content", value: "content" },
  { label: "Loading", value: "loading" },
  { label: "Empty", value: "empty" },
  { label: "Error", value: "error" },
];

export const ACTIVITY_ITEMS: ActivityItem[] = [
  { id: 1, title: "Order 1042 shipped", meta: "Birchwood Goods, 2 hours ago" },
  { id: 2, title: "Refund issued for order 1038", meta: "Juniper Row, yesterday" },
  { id: 3, title: "Order 1051 placed", meta: "Linden Works, yesterday" },
];

const CUSTOMERS = [
  "Alder & Finch", "Birchwood Goods", "Cedar Lane Co.", "Dunmore Supply", "Elmstead Home",
  "Fernhill Market", "Garnet Street", "Hollis Outfitters", "Ironbark Trading", "Juniper Row",
  "Kestrel Foods", "Linden Works",
];

const CITIES = ["Portland", "Austin", "Denver", "Chicago", "Raleigh", "Seattle", "Boston"];

const CATALOG: Omit<OrderLine, "quantity">[] = [
  { sku: "SKU-1001", name: "Canvas tote", price: 28 },
  { sku: "SKU-1002", name: "Enamel mug", price: 16 },
  { sku: "SKU-1003", name: "Linen throw", price: 64 },
  { sku: "SKU-1004", name: "Brass desk lamp", price: 92 },
  { sku: "SKU-1005", name: "Wool socks, 3 pack", price: 24 },
];

const STATUSES: OrderStatus[] = ["delivered", "delivered", "shipped", "paid", "pending", "refunded"];

const ORDER_COUNT = 60;
const FIRST_ORDER_ID = 1001;
const DAYS_SPREAD = 110;
const DAY_MS = 86_400_000;

// A seeded sequence, so every load shows the same sample data.
const seeded = (seed: number): number => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

const pick = <T>(list: T[], seed: number): T => list[Math.floor(seeded(seed) * list.length)];

const buildLines = (index: number): OrderLine[] => {
  const count = 1 + Math.floor(seeded(index + 300) * 3);

  return Array.from({ length: count }, (_, line) => ({
    ...pick(CATALOG, index * 7 + line),
    quantity: 1 + Math.floor(seeded(index * 11 + line) * 3),
  }));
};

const buildOrder = (index: number): OrderDetail => {
  const lines = buildLines(index);
  const createdAt = new Date(Date.now() - Math.floor(seeded(index + 100) * DAYS_SPREAD) * DAY_MS);

  return {
    id: FIRST_ORDER_ID + index,
    customer: pick(CUSTOMERS, index + 200),
    status: pick(STATUSES, index + 400),
    total: lines.reduce((sum, { price, quantity }) => sum + price * quantity, 0),
    createdAt: createdAt.toISOString(),
    city: pick(CITIES, index + 500),
    note: index % 4 === 0 ? "Leave at the front desk." : "",
    lines,
  };
};

export const MOCK_ORDER_DETAILS: OrderDetail[] = Array.from({ length: ORDER_COUNT }, (_, index) =>
  buildOrder(index)).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

export const MOCK_ORDERS: OrderRow[] = MOCK_ORDER_DETAILS.map(
  ({ id, customer, status, total, createdAt }) => ({ id, customer, status, total, createdAt }),
);
