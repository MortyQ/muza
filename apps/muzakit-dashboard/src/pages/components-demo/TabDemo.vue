<script lang="ts" setup>
import { ref } from "vue";

import { VButton, VTab, type ITab, type TabSelectedPayload } from "@muzakit/ui";

const COUNTED_TABS: ITab[] = [
  { id: "all", label: "All", count: 1284 },
  { id: "active", label: "Active", count: 312 },
  { id: "draft", label: "Draft", count: 0 },
  { id: "archived", label: "Archived" },
  { id: "locked", label: "Locked", disabled: true },
];

const lateTabs = ref<ITab[]>([]);
const lateLoading = ref(false);
const reset = ref(false);
const lastSelected = ref<number | string | null>(null);

const loadTabs = () => {
  lateTabs.value = [];
  lateLoading.value = true;
  setTimeout(() => {
    lateTabs.value = [
      { id: "orders", label: "Orders", count: 48 },
      { id: "returns", label: "Returns", count: 3 },
    ];
    lateLoading.value = false;
  }, 1200);
};

const onSelected = (payload: TabSelectedPayload) => {
  lastSelected.value = payload.tabId;
  reset.value = false;
};
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-2">
      <p class="text-xs text-foreground-muted">
        Arrow keys, Home and End move focus; Enter or Space selects. Last selected:
        {{ lastSelected ?? "—" }}
      </p>
      <VTab
        :reset
        :tabs="COUNTED_TABS"
        :use-hash="false"
        @tab-selected="onSelected"
      >
        <template #tabs-right="{ currentTabId }">
          <span class="text-xs text-foreground-muted">Showing {{ currentTabId }}</span>
          <VButton
            text="Reset"
            variant="neutral"
            @click="reset = true"
          />
        </template>
        <template #all>
          <p class="text-base text-foreground">
            Every listing.
          </p>
        </template>
        <template #active>
          <p class="text-base text-foreground">
            Live listings.
          </p>
        </template>
        <template #draft>
          <p class="text-base text-foreground">
            Nothing in draft.
          </p>
        </template>
        <template #archived>
          <p class="text-base text-foreground">
            Archived listings.
          </p>
        </template>
      </VTab>
    </div>

    <div class="flex flex-col gap-2">
      <div>
        <VButton
          :loading="lateLoading"
          text="Load tabs"
          variant="neutral"
          @click="loadTabs"
        />
      </div>
      <VTab
        :loading="lateLoading"
        :tabs="lateTabs"
        :use-hash="false"
      >
        <template #orders>
          <p class="text-base text-foreground">
            Orders panel.
          </p>
        </template>
        <template #returns>
          <p class="text-base text-foreground">
            Returns panel.
          </p>
        </template>
      </VTab>
    </div>
  </div>
</template>
