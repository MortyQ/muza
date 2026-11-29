<script lang="ts" setup>
/**
 * A collapsible panel on the right edge of a page region: a 44px strip while closed; open, it is
 * a column beside the content (from 1280px), a panel over it (768-1279px) or a full-screen sheet
 * (phones). Open state is `v-model:open`. Non-modal: focus is never trapped.
 *
 * Row contract: the dock is a sibling, not a wrapper. Put it as the LAST child of a flex row that
 * is `position: relative`, next to the content that should narrow when it opens. The tablet
 * overlay anchors to that row. Below 768px the strip is hidden: the consumer provides its own
 * trigger that sets the model.
 */
import { computed, nextTick, useId, useTemplateRef, watch } from "vue";

import VButton from "../base/VButton.vue";
import VIcon from "../base/VIcon.vue";

import type { VSideDockProps } from "./VSideDock.types";

const {
  title,
  icon = "lucide:panel-right",
  badge = null,
  indicator = null,
  indicatorLabel = "",
  width = {},
  keepMounted = false,
  closeLabel = "",
} = defineProps<VSideDockProps>();

defineSlots<{
  default?: () => unknown
  "header-actions"?: () => unknown
  footer?: () => unknown
}>();

const panelId = useId();

const stripRef = useTemplateRef<HTMLButtonElement>("strip");
const panelRef = useTemplateRef<HTMLElement>("panel");

const open = defineModel<boolean>("open", { default: false });

const badgeText = computed<string>(() => {
  if (typeof badge === "number") return badge > 99 ? "99+" : String(badge);
  return badge ?? "";
});

const hasBadge = computed<boolean>(() =>
  typeof badge === "number" ? badge > 0 : badgeText.value !== "");

const stripLabel = computed<string>(() =>
  [title, hasBadge.value ? badgeText.value : "", indicator ? indicatorLabel : ""]
    .filter(Boolean)
    .join(", "));

const rootStyle = computed<Record<string, string>>(() => ({
  "--v-side-dock-min": width.min ?? "300px",
  "--v-side-dock-ratio": width.ratio ?? "22%",
  "--v-side-dock-max": width.max ?? "440px",
}));

// The element that had focus when the dock opened: where focus goes back to on phones, where the
// strip is hidden and cannot take it.
let opener: HTMLElement | null = null;

const isStripVisible = (): boolean => {
  const strip = stripRef.value;
  return strip !== null && strip.offsetParent !== null;
};

const close = () => {
  open.value = false;
};

// DOM work on change only: focus goes into the panel once it is there, and back out on close.
watch(open, (isOpen) => {
  if (isOpen) {
    const active = document.activeElement;
    opener = active instanceof HTMLElement && active !== document.body ? active : null;
    void nextTick(() => panelRef.value?.focus());
    return;
  }

  // The strip is shown again on the next tick; on phones it stays hidden, so the element that
  // opened the dock takes the focus instead.
  void nextTick(() => {
    (isStripVisible() ? stripRef.value : opener)?.focus();
    opener = null;
  });
});
</script>

<template>
  <aside
    :class="{ 'v-side-dock--open': open }"
    :style="rootStyle"
    class="v-side-dock"
  >
    <Transition name="v-side-dock-strip">
      <button
        v-show="!open"
        ref="strip"
        :aria-controls="panelId"
        :aria-expanded="open"
        :aria-label="stripLabel"
        class="v-side-dock__strip"
        type="button"
        @click="open = true"
      >
        <span class="v-side-dock__mark">
          <VIcon
            :icon
            :size="18"
            class="v-side-dock__icon"
          />
          <span
            v-if="hasBadge"
            aria-hidden="true"
            class="v-side-dock__badge"
          >
            {{ badgeText }}
          </span>
          <span
            v-if="indicator"
            :class="`v-side-dock__dot--${indicator}`"
            aria-hidden="true"
            class="v-side-dock__dot"
          />
        </span>
        <span class="v-side-dock__label">
          {{ title }}
        </span>
      </button>
    </Transition>

    <Transition name="v-side-dock-panel">
      <section
        v-if="open || keepMounted"
        v-show="open"
        :id="panelId"
        ref="panel"
        :aria-label="title"
        class="v-side-dock__panel"
        role="region"
        tabindex="-1"
        @keydown.esc="close"
      >
        <header class="v-side-dock__header">
          <h2 class="v-side-dock__title">
            {{ title }}
          </h2>
          <div class="v-side-dock__actions">
            <slot name="header-actions" />
            <VButton
              :aria-label="closeLabel || `Close ${title}`"
              class="v-side-dock__close"
              icon="lucide:x"
              variant="neutral"
              @click="close"
            />
          </div>
        </header>

        <div class="v-side-dock__body">
          <slot />
        </div>

        <footer
          v-if="$slots.footer"
          class="v-side-dock__footer"
        >
          <slot name="footer" />
        </footer>
      </section>
    </Transition>
  </aside>
</template>

<style lang="scss" scoped>
@use "../../styles/components/layout/vsidedock.scss";
</style>
