<script lang="ts" setup>
import { ref } from "vue";

import {
  type AccordionItem,
  type SegmentOption,
  type SelectOption,
  useModal,
  VAccordion,
  VAvatar,
  VButton,
  VDatepicker,
  VDrawer,
  VInput,
  VModal,
  VSegmentedControl,
  VSelect,
  VSwitch,
  VTag,
  VTooltip,
} from "@muzakit/ui";

const MODAL_ID = "field-additions-demo-modal";
const DRAWER_ID = "field-additions-demo-drawer";

const CHANNELS: SegmentOption<string>[] = [
  "Amazon", "Walmart", "Target", "TikTok Shop", "Shopify", "eBay", "Etsy", "Wayfair",
].map(label => ({ label, value: label }));

const MARKETPLACES: SelectOption[] = [
  { label: "Amazon", value: "amazon" },
  { label: "Walmart", value: "walmart" },
  { label: "Target (not connected)", value: "target", $isDisabled: true },
];

const SECTIONS: AccordionItem[] = [
  { id: "listings", title: "Listings sync", subtitle: "Every 15 minutes", icon: "lucide:refresh-cw" },
  { id: "pricing", title: "Repricing", icon: "lucide:tag" },
];

const TEAM = ["Ada Lovelace", "Ada Lovelace", "Ada Lovelace", "Ada Lovelace"];

const { open: openModal } = useModal(MODAL_ID, false);
const { open: openDrawer } = useModal(DRAWER_ID, false);

const email = ref("");
const channel = ref("Wayfair");
const marketplace = ref<SelectOption | null>(null);
const launchDate = ref<Date | null>(null);
const openSections = ref<(string | number)[]>([]);
const enabled = ref<Record<string, boolean>>({ listings: true, pricing: false });
const search = ref("");
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
      <VInput
        v-model="email"
        name="Email"
        required
      />
      <VSelect
        v-model="marketplace"
        :options="MARKETPLACES"
        name="Marketplace"
        required
      />
      <VDatepicker
        v-model="launchDate"
        name="Launch date"
        required
      />
    </div>
    <p class="text-xs text-foreground-muted">
      Required fields, and a disabled option in the marketplace list.
    </p>

    <div class="max-w-sm">
      <VSegmentedControl
        v-model="channel"
        :options="CHANNELS"
        wrap
      />
    </div>

    <div class="flex items-center gap-2">
      <VAvatar
        v-for="(name, index) in TEAM"
        :key="index"
        :name
        :tone="index"
      />
      <VTooltip
        placement="top"
        text="Copy"
      >
        <VButton
          text="Narrow tooltip"
          variant="neutral"
        />
      </VTooltip>
    </div>

    <div class="max-w-xl">
      <VAccordion
        v-model="openSections"
        :items="SECTIONS"
        multiple
      >
        <template #title="{ item }">
          <span class="flex items-center gap-2">
            {{ item.title }}
            <VTag
              v-if="item.id === 'listings'"
              color="success"
              label="Live"
              variant="outline"
            />
          </span>
        </template>
        <template #actions="{ item }">
          <VSwitch v-model="enabled[String(item.id)]" />
        </template>
        <template #content="{ item }">
          <p class="text-base text-foreground-secondary">
            Settings for {{ item.title }}.
          </p>
        </template>
      </VAccordion>
    </div>

    <div class="flex gap-2">
      <VButton
        text="Modal with description"
        variant="neutral"
        @click="openModal"
      />
      <VButton
        text="Drawer with subheader"
        variant="neutral"
        @click="openDrawer"
      />
    </div>

    <VModal
      :id="MODAL_ID"
      description="The date picker below opens above the modal, unclipped."
      title="Schedule a launch"
    >
      <VDatepicker
        v-model="launchDate"
        name="Launch date"
      />
    </VModal>

    <VDrawer
      :id="DRAWER_ID"
      title="Products"
    >
      <template #subheader>
        <VInput
          v-model="search"
          name="Search"
          type="search"
        />
      </template>
      <p
        v-for="n in 60"
        :key="n"
        class="text-base text-foreground"
      >
        Product {{ n }}
      </p>
    </VDrawer>
  </div>
</template>
