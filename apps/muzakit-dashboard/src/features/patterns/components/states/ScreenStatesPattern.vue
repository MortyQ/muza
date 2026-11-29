<script lang="ts" setup>
import {
  VButton, VCard, VEmptyState, VInfoNotice, VSegmentedControl, VSkeleton,
} from "@muzakit/ui";

import { useScreenStates } from "../../composables/useScreenStates";
import { ACTIVITY_ITEMS, SCREEN_STATE_OPTIONS } from "../../constants";

const { state, reload } = useScreenStates();
</script>

<template>
  <div class="screen-states">
    <VSegmentedControl
      v-model="state"
      :options="SCREEN_STATE_OPTIONS"
    />

    <VCard padding="md">
      <div class="screen-states__body">
        <ul
          v-if="state === 'content'"
          class="screen-states__list"
        >
          <li
            v-for="item in ACTIVITY_ITEMS"
            :key="item.id"
            class="screen-states__item"
          >
            <span class="screen-states__title">{{ item.title }}</span>
            <span class="screen-states__meta">{{ item.meta }}</span>
          </li>
        </ul>

        <ul
          v-else-if="state === 'loading'"
          aria-label="Loading activity"
          class="screen-states__list"
          role="status"
        >
          <li
            v-for="item in ACTIVITY_ITEMS"
            :key="item.id"
            class="screen-states__item"
          >
            <VSkeleton
              size="base"
              width="55%"
            />
            <VSkeleton
              size="xs"
              width="35%"
            />
          </li>
        </ul>

        <VEmptyState
          v-else-if="state === 'empty'"
          text="No activity yet"
        >
          <template #action>
            <VButton
              size="sm"
              text="Load sample activity"
              variant="link"
              @click="reload"
            />
          </template>
        </VEmptyState>

        <div
          v-else
          class="screen-states__error"
        >
          <VInfoNotice
            :card="false"
            icon="lucide:circle-alert"
            subtitle="The request failed. Nothing was changed."
            title="Activity did not load"
            tone="danger"
          />
          <VButton
            text="Retry"
            variant="neutral"
            @click="reload"
          />
        </div>
      </div>
    </VCard>
  </div>
</template>

<style scoped>
.screen-states {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--ui-space-md);
}

.screen-states > :last-child {
  align-self: stretch;
}

.screen-states__body {
  min-height: calc(var(--ui-space-4xl) * 3);
}

.screen-states__list {
  display: flex;
  flex-direction: column;
  list-style: none;
  margin: 0;
  padding: 0;
}

.screen-states__item {
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-2xs);
  padding: var(--ui-space-md) 0;
  border-bottom: 1px solid var(--ui-border-subtle);
}

.screen-states__title {
  font-size: var(--ui-text-base);
  line-height: var(--ui-leading-base);
  color: var(--ui-foreground);
}

.screen-states__meta {
  font-size: var(--ui-text-xs);
  line-height: var(--ui-leading-xs);
  color: var(--ui-foreground-muted);
}

.screen-states__error {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--ui-space-lg);
}
</style>
