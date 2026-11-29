<script lang="ts" setup>
import { ref } from "vue";

import { VAccordion, VSwitch, VTag, type AccordionItem } from "@muzakit/ui";

const openPanels = ref<(string | number)[]>(["shipping"]);
const accordionItems: AccordionItem[] = [
  {
    id: "shipping",
    title: "Shipping",
    subtitle: "Delivery windows and carriers",
    icon: "lucide:truck",
    content: "Orders placed before 14:00 ship the same day.",
  },
  {
    id: "returns",
    title: "Returns",
    subtitle: "30-day window",
    icon: "lucide:rotate-ccw",
    content: "Unopened items can be returned within 30 days of delivery.",
  },
  {
    id: "warranty",
    title: "Warranty",
    icon: "lucide:shield-check",
    content: "All hardware carries a two-year limited warranty.",
    disabled: true,
  },
];

const SECTIONS: AccordionItem[] = [
  { id: "listings", title: "Listings sync", subtitle: "Every 15 minutes", icon: "lucide:refresh-cw" },
  { id: "pricing", title: "Repricing", icon: "lucide:tag" },
];

const openSections = ref<(string | number)[]>([]);
const enabled = ref<Record<string, boolean>>({ listings: true, pricing: false });
</script>

<template>
  <p class="text-base text-foreground-secondary">
    Single-open by default; pass <code>multiple</code> to keep several panels open.
  </p>
  <VAccordion
    v-model="openPanels"
    :items="accordionItems"
    variant="outlined"
  />

  <p class="text-base text-foreground-secondary">
    The title, actions and content slots.
  </p>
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
</template>
