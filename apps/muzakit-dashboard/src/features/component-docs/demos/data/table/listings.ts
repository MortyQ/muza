import type { Column, ExpandableRow } from "@muzakit/ui";

// Rows shared by the demos below. Declared, since an `ExpandableRow` reads undeclared fields
// as `unknown`.
export interface ListingRow extends ExpandableRow {
  name: string
  channel: string
  status: "Live" | "Paused"
  orders: number
  revenue: number
}

export const listingColumns: Column<ListingRow>[] = [
  { key: "name", label: "Listing", width: "260px" },
  { key: "channel", label: "Channel", width: "140px" },
  { key: "status", label: "Status", width: "120px" },
  {
    key: "orders",
    label: "Orders",
    width: "120px",
    align: "right",
    format: { number: { type: "default" } },
  },
  { key: "revenue", label: "Revenue", width: "flex", align: "right", format: { currency: "USD" } },
];

export const listing = (
  id: number,
  name: string,
  channel: string,
  status: ListingRow["status"],
  orders: number,
): ListingRow => ({ id, name, channel, status, orders, revenue: orders * 24.5 });

export const brandTree: ListingRow[] = [
  {
    ...listing(1, "Northwind", "All channels", "Live", 1840),
    children: [
      listing(11, "Northwind · Amazon", "Amazon", "Live", 1120),
      listing(12, "Northwind · Walmart", "Walmart", "Live", 520),
      listing(13, "Northwind · Target", "Target", "Paused", 200),
    ],
  },
  {
    ...listing(2, "Bluebird", "All channels", "Live", 960),
    children: [
      listing(21, "Bluebird · Amazon", "Amazon", "Live", 700),
      listing(22, "Bluebird · TikTok Shop", "TikTok Shop", "Live", 260),
    ],
  },
  listing(3, "Copperline", "Amazon", "Paused", 310),
];

export const flatListings: ListingRow[] = Array.from({ length: 24 }, (_, i) => listing(
  100 + i,
  `Listing ${String(i + 1).padStart(2, "0")}`,
  ["Amazon", "Walmart", "Target", "TikTok Shop"][i % 4] ?? "Amazon",
  i % 3 === 0 ? "Paused" : "Live",
  120 + i * 37,
));
