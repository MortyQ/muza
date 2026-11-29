<script lang="ts" setup>
import { computed } from "vue";

import { VButton, VDrawer, VInfoNotice, VLoader, VTag } from "@muzakit/ui";

import { useMockOrder } from "../../composables/useMockOrder";
import { ORDER_DRAWER_ID, STATUS_PRESENTATION } from "../../constants";

const { orderId } = defineProps<{
  orderId: number | null
}>();

const { data: detail, loading, error, refetch } = useMockOrder(() => orderId);

// Identity, not activity: `detail` keeps the previous order while the next one is in flight, so
// "is it loading" would still paint order A's body under order B's title.
const isStale = computed<boolean>(() => detail.value?.id !== orderId);

const formatTotal = (value: number): string =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD" });
</script>

<template>
  <VDrawer
    :id="ORDER_DRAWER_ID"
    :title="orderId === null ? 'Order' : `Order ${orderId}`"
    width="md"
  >
    <p
      v-if="orderId === null"
      class="order-drawer__hint"
    >
      Select an order in the table.
    </p>

    <div
      v-else-if="error"
      class="order-drawer__state"
    >
      <VInfoNotice
        :card="false"
        :subtitle="error.message"
        icon="lucide:circle-alert"
        title="This order did not load"
        tone="danger"
      />
      <VButton
        :loading
        text="Retry"
        variant="neutral"
        @click="refetch"
      />
    </div>

    <div
      v-else-if="isStale || !detail"
      class="order-drawer__state"
    >
      <VLoader message="Loading order" />
    </div>

    <div
      v-else
      class="order-drawer__body"
    >
      <dl class="order-drawer__facts">
        <div class="order-drawer__fact">
          <dt>Customer</dt>
          <dd>{{ detail.customer }}</dd>
        </div>
        <div class="order-drawer__fact">
          <dt>Status</dt>
          <dd>
            <VTag
              :color="STATUS_PRESENTATION[detail.status].color"
              :label="STATUS_PRESENTATION[detail.status].label"
              variant="outline"
            />
          </dd>
        </div>
        <div class="order-drawer__fact">
          <dt>Ship to</dt>
          <dd>{{ detail.city }}</dd>
        </div>
        <div class="order-drawer__fact">
          <dt>Total</dt>
          <dd>{{ formatTotal(detail.total) }}</dd>
        </div>
      </dl>

      <ul class="order-drawer__lines">
        <li
          v-for="line in detail.lines"
          :key="line.sku"
          class="order-drawer__line"
        >
          <span>{{ line.quantity }} x {{ line.name }}</span>
          <span class="order-drawer__sku">{{ line.sku }}</span>
        </li>
      </ul>

      <p
        v-if="detail.note"
        class="order-drawer__note"
      >
        {{ detail.note }}
      </p>
    </div>
  </VDrawer>
</template>

<style scoped>
.order-drawer__hint,
.order-drawer__note {
  font-size: var(--ui-text-base);
  line-height: var(--ui-leading-base);
  color: var(--ui-foreground-secondary);
}

.order-drawer__state {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--ui-space-lg);
}

.order-drawer__body {
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-xl);
}

.order-drawer__facts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--ui-space-lg);
}

.order-drawer__fact {
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-2xs);

  dt {
    font-size: var(--ui-text-xs);
    line-height: var(--ui-leading-xs);
    color: var(--ui-foreground-muted);
  }

  dd {
    font-size: var(--ui-text-base);
    line-height: var(--ui-leading-base);
    color: var(--ui-foreground);
  }
}

.order-drawer__lines {
  display: flex;
  flex-direction: column;
  list-style: none;
  margin: 0;
  padding: 0;
}

.order-drawer__line {
  display: flex;
  justify-content: space-between;
  gap: var(--ui-space-md);
  padding: var(--ui-space-md) 0;
  border-bottom: 1px solid var(--ui-border-subtle);
  font-size: var(--ui-text-base);
  line-height: var(--ui-leading-base);
  color: var(--ui-foreground);
}

.order-drawer__sku {
  color: var(--ui-foreground-muted);
  font-variant-numeric: tabular-nums;
}
</style>
