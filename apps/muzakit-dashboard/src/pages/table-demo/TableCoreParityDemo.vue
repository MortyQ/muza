<script lang="ts" setup>
import { computed, ref } from "vue";

import {
  VButton,
  VTable,
  tableHeight,
  type Column,
  type ExpandableRow,
  type MultiSelectConfig,
} from "@muzakit/ui";

// Rows shared by the demos below. Declared, since an `ExpandableRow` reads undeclared fields
// as `unknown`.
interface ListingRow extends ExpandableRow {
  name: string
  channel: string
  status: "Live" | "Paused"
  orders: number
  revenue: number
}

const listingColumns: Column<ListingRow>[] = [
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

const listing = (
  id: number,
  name: string,
  channel: string,
  status: ListingRow["status"],
  orders: number,
): ListingRow => ({ id, name, channel, status, orders, revenue: orders * 24.5 });

const brandTree: ListingRow[] = [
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

const flatListings: ListingRow[] = Array.from({ length: 24 }, (_, i) => listing(
  100 + i,
  `Listing ${String(i + 1).padStart(2, "0")}`,
  ["Amazon", "Walmart", "Target", "TikTok Shop"][i % 4] ?? "Amazon",
  i % 3 === 0 ? "Paused" : "Live",
  120 + i * 37,
));

const DEPENDENT_SELECT = {
  enabled: true,
  selectionMode: "dependent",
  selectChildren: true,
  selectParent: true,
} as const satisfies MultiSelectConfig;

const selectedListings = ref<ListingRow[]>([]);
const statusFilter = ref<ListingRow["status"] | null>(null);
const emptyCleared = ref(0);

const filteredListings = computed<ListingRow[]>(() => flatListings
  .filter(row => statusFilter.value === null || row.status === statusFilter.value));

// The page chrome above this demo's table: topbar, page padding and the section's heading.
const FILL_OFFSET = 240;

const clearEmptyFilters = () => {
  emptyCleared.value += 1;
};
</script>

<template>
  <!-- ── Dependent select-all over collapsed parents ── -->
  <section class="table-parity-demo__section">
    <h2 class="table-parity-demo__title">
      Dependent selection · Select all over collapsed parents
    </h2>
    <p class="table-parity-demo__desc">
      Leave the brands collapsed and tick the header checkbox: every channel listing beneath them
      is selected too. Selected: <code>{{ selectedListings.length }}</code>.
    </p>
    <VTable
      v-model:selected-rows="selectedListings"
      :columns="listingColumns"
      :data="brandTree"
      :height="280"
      :multi-select="DEPENDENT_SELECT"
      :virtualized="false"
      expand-mode="auto"
    />
  </section>

  <!-- ── Custom empty state ── -->
  <section class="table-parity-demo__section">
    <h2 class="table-parity-demo__title">
      Custom empty state
    </h2>
    <p class="table-parity-demo__desc">
      <code>#empty-state</code> replaces the default icon, title and description.
      Cleared: <code>{{ emptyCleared }}</code>.
    </p>
    <VTable
      :columns="listingColumns"
      :data="[]"
      :height="240"
      :virtualized="false"
    >
      <template #empty-state>
        <div class="table-parity-demo__empty">
          <p class="table-parity-demo__desc">
            No listings match these filters.
          </p>
          <VButton
            text="Clear filters"
            variant="secondary"
            @click="clearEmptyFilters"
          />
        </div>
      </template>
    </VTable>
  </section>

  <!-- ── Toolbar search beside filters ── -->
  <section class="table-parity-demo__section">
    <h2 class="table-parity-demo__title">
      Toolbar search beside filters
    </h2>
    <p class="table-parity-demo__desc">
      The search column stops at 280px, so the <code>toolbar-filters</code> slot sits right next
      to it. In a toolbar 500px wide or narrower the search takes the full row.
    </p>
    <VTable
      :columns="listingColumns"
      :data="filteredListings"
      :height="280"
      :toolbar="{ enabled: true, title: 'Listings', search: { placeholder: 'Search listings...' } }"
      :virtualized="false"
    >
      <template #toolbar-filters>
        <div class="table-parity-demo__filters">
          <VButton
            :variant="statusFilter === null ? 'primary' : 'neutral'"
            text="All"
            @click="statusFilter = null"
          />
          <VButton
            v-for="status in (['Live', 'Paused'] as const)"
            :key="status"
            :text="status"
            :variant="statusFilter === status ? 'primary' : 'neutral'"
            @click="statusFilter = status"
          />
        </div>
      </template>
    </VTable>
  </section>

  <!-- ── Taller rows ── -->
  <section class="table-parity-demo__section">
    <h2 class="table-parity-demo__title">
      rowHeight 64 — header and checkbox column stay put
    </h2>
    <p class="table-parity-demo__desc">
      Two-line cells at <code>rowHeight</code> 64. The header and the checkbox column keep the
      default row's size.
    </p>
    <VTable
      :columns="listingColumns"
      :data="flatListings.slice(0, 6)"
      :height="360"
      :multi-select="{ enabled: true }"
      :row-height="64"
      :virtualized="false"
    >
      <template #cell-name="{ row }">
        <div class="table-parity-demo__two-line">
          <span>{{ row.name }}</span>
          <span class="table-parity-demo__meta">{{ row.channel }} · {{ row.status }}</span>
        </div>
      </template>
    </VTable>
  </section>

  <!-- ── Viewport-filling height ── -->
  <section class="table-parity-demo__section">
    <h2 class="table-parity-demo__title">
      Sized by tableHeight
    </h2>
    <p class="table-parity-demo__desc">
      <code>tableHeight({{ FILL_OFFSET }}, { toolbar: true, pagination: true })</code> =
      <code>{{ tableHeight(FILL_OFFSET, { toolbar: true, pagination: true }) }}</code>: the table,
      its toolbar and its pagination bar fill the viewport below the page chrome.
    </p>
    <VTable
      :columns="listingColumns"
      :data="flatListings"
      :height="tableHeight(FILL_OFFSET, { toolbar: true, pagination: true })"
      :pagination="{ total: flatListings.length, pageSize: 25 }"
      :toolbar="{ enabled: true, title: 'All listings', actions: { refresh: true } }"
    />
  </section>
</template>

<style scoped>
.table-parity-demo__section {
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-lg);
}

.table-parity-demo__title {
  font-size: var(--ui-text-lg);
  font-weight: var(--ui-weight-strong);
  color: var(--ui-foreground);
  margin: 0;
}

.table-parity-demo__desc {
  font-size: var(--ui-text-base);
  line-height: var(--ui-leading-base);
  color: var(--ui-foreground-secondary);
  margin: 0;
}

.table-parity-demo__filters {
  display: flex;
  flex-wrap: wrap;
  gap: var(--ui-space-md);
}

.table-parity-demo__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--ui-space-lg);
}

.table-parity-demo__two-line {
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-2xs);
}

.table-parity-demo__meta {
  font-size: var(--ui-text-xs);
  line-height: var(--ui-leading-xs);
  color: var(--ui-foreground-muted);
}
</style>
