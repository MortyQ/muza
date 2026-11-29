<script lang="ts" setup>
import { computed, nextTick, useTemplateRef, watch } from "vue";

import VIcon from "../base/VIcon.vue";

import type { ActionMenuItem, ActionMenuPlacement } from "./VActionMenu.types";
import VFloating from "./VFloating.vue";

const { items, label = "More actions", placement = "top-right" } = defineProps<{
  items: ReadonlyArray<ActionMenuItem>
  /** The trigger's accessible name, and the menu's. */
  label?: string
  placement?: ActionMenuPlacement
}>();

const floating = useTemplateRef<InstanceType<typeof VFloating>>("floating");
const trigger = useTemplateRef<HTMLButtonElement>("trigger");
const menu = useTemplateRef<HTMLElement>("menu");

const isOpen = computed<boolean>(() => !!floating.value?.isOpen);

const enabledItems = (): HTMLElement[] =>
  Array.from(menu.value?.querySelectorAll<HTMLElement>("[role=menuitem]:not([disabled])") ?? []);

const onSelect = (item: ActionMenuItem) => {
  item.onSelect();
  floating.value?.close();
};

const onMenuKeydown = (event: KeyboardEvent) => {
  if (event.key === "Tab") {
    floating.value?.close();
    return;
  }

  const entries = enabledItems();
  if (!entries.length) return;

  const index = entries.findIndex(entry => entry === document.activeElement);
  const next = {
    ArrowDown: (index + 1) % entries.length,
    ArrowUp: (index - 1 + entries.length) % entries.length,
    Home: 0,
    End: entries.length - 1,
  }[event.key];

  if (next === undefined) return;

  event.preventDefault();
  entries[next]?.focus();
};

// A side effect on change: focus enters the menu when it opens, and goes back to the trigger when
// it closes, unless the user already moved it elsewhere (a click outside, Tab). `post`: only once
// the menu has left the DOM does a focused item hand focus to <body>, which is the signal.
watch(isOpen, async (open, wasOpen) => {
  if (open) {
    // VFloating measures the content before it shows it; two ticks put it on screen.
    await nextTick();
    await nextTick();
    enabledItems()[0]?.focus({ preventScroll: true });
    return;
  }

  if (!wasOpen) return;
  if (document.activeElement === document.body || document.activeElement === null) {
    trigger.value?.focus();
  }
}, { flush: "post" });
</script>

<template>
  <VFloating
    ref="floating"
    :placement
    content-class="v-action-menu__floating"
    unstyled
  >
    <template #trigger="{ isOpen: open }">
      <button
        ref="trigger"
        :aria-expanded="open"
        :aria-label="label"
        aria-haspopup="menu"
        class="v-action-menu__trigger"
        type="button"
      >
        <VIcon
          :size="16"
          icon="lucide:ellipsis"
        />
      </button>
    </template>

    <template #content>
      <div
        ref="menu"
        :aria-label="label"
        class="v-action-menu"
        role="menu"
        @keydown="onMenuKeydown"
      >
        <button
          v-for="item in items"
          :key="item.id ?? item.label"
          :class="`v-action-menu__item--${item.variant ?? 'default'}`"
          :disabled="item.variant === 'ghost'"
          class="v-action-menu__item"
          role="menuitem"
          tabindex="-1"
          type="button"
          @click.stop="onSelect(item)"
        >
          <VIcon
            :icon="item.icon"
            :size="16"
          />
          <span class="v-action-menu__label">{{ item.label }}</span>
        </button>
      </div>
    </template>
  </VFloating>
</template>

<style lang="scss" scoped>
@use "../../styles/components/overlay/vactionmenu.scss";
</style>

<!-- teleported: VFloating's wrapper lands in <body>, out of reach of the scoped block, and its
     unstyled mode still paints a surface. The menu draws its own rounded chrome, so the wrapper's
     square background must go or it shows past the corners. -->
<style>
.v-floating-content.v-floating--unstyled.v-action-menu__floating {
  background-color: transparent;
}
</style>
