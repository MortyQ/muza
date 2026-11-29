<script lang="ts" setup>
import { computed, ref } from "vue";

import { VButton, VInput, VSideDock, type SideDockIndicator } from "@muzakit/ui";

const NOTE_ROWS = ["Q3 listing refresh", "Holiday bundle pricing", "Retailer A/B test"];

const open = ref(false);
const draft = ref("");
const unread = ref(140);

const indicator = computed<SideDockIndicator | null>(() => draft.value ? "warning" : null);

const markRead = () => {
  unread.value = 0;
};
</script>

<template>
  <div class="flex flex-col gap-3">
    <div class="flex flex-wrap items-center gap-2">
      <VButton
        class="md:hidden"
        text="Open notes"
        variant="neutral"
        @click="open = true"
      />
      <VButton
        text="Mark all read"
        variant="neutral"
        @click="markRead"
      />
      <span class="text-xs text-foreground-muted">
        Open: {{ open }} · type in the field, close, reopen — the draft stays (keepMounted).
      </span>
    </div>

    <div class="relative flex h-96 rounded-xl border border-border bg-surface-sunken p-3">
      <main class="min-w-0 flex-1 overflow-y-auto">
        <ul class="flex flex-col gap-2">
          <li
            v-for="row in NOTE_ROWS"
            :key="row"
            class="rounded-lg border border-border bg-surface p-3 text-base text-foreground"
          >
            {{ row }}
          </li>
        </ul>
      </main>

      <VSideDock
        v-model:open="open"
        :badge="unread"
        :indicator
        indicator-label="Unsaved draft"
        keep-mounted
        title="Notes"
      >
        <template #header-actions>
          <VButton
            aria-label="Mark all read"
            icon="lucide:check-check"
            variant="neutral"
            @click="markRead"
          />
        </template>

        <VInput
          v-model="draft"
          placeholder="Write a note…"
          textarea
        />

        <template #footer>
          <VButton
            text="Discard"
            variant="neutral"
            @click="draft = ''"
          />
          <VButton
            :disabled="!draft"
            text="Save"
            @click="draft = ''"
          />
        </template>
      </VSideDock>
    </div>
  </div>
</template>
