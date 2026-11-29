<script lang="ts" setup>
import { ref } from "vue";

import { VButton, useModal } from "@muzakit/ui";

import { MOCK_ORDERS, ORDER_DRAWER_ID } from "../../constants";
import PatternBlock from "../PatternBlock.vue";

import FilteredTablePattern from "./FilteredTablePattern.vue";
import OrderDetailDrawer from "./OrderDetailDrawer.vue";

const drawer = useModal(ORDER_DRAWER_ID);

const LATEST_ORDER_ID = MOCK_ORDERS[0].id;

const selectedId = ref<number | null>(null);

const onSelect = (id: number) => {
  selectedId.value = id;
  drawer.open();
};
</script>

<template>
  <PatternBlock
    :built-from="['VTable', 'VSelect', 'VBulkActionBar', 'VTag']"
    title="Filtered table"
    when="A list the reader narrows with search, a status and the header's date range."
  >
    <FilteredTablePattern @select="onSelect" />
  </PatternBlock>

  <PatternBlock
    :built-from="['VDrawer', 'VLoader', 'VInfoNotice', 'VButton']"
    title="Detail drawer"
    when="The record behind a row, opened beside the list so the reader keeps their place."
  >
    <p class="orders-patterns__hint">
      Click a row above. Order 1007 is set to fail, so the error branch can be seen.
    </p>
    <VButton
      text="Open the latest order"
      variant="neutral"
      @click="onSelect(LATEST_ORDER_ID)"
    />
    <OrderDetailDrawer :order-id="selectedId" />
  </PatternBlock>
</template>

<style scoped>
.orders-patterns__hint {
  margin-bottom: var(--ui-space-md);
  font-size: var(--ui-text-base);
  line-height: var(--ui-leading-base);
  color: var(--ui-foreground-secondary);
}
</style>
