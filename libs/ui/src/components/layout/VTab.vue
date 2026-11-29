<script lang="ts" setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useId,
  useTemplateRef,
  watch,
  type Component,
} from "vue";

import { useRoute, useRouter, type RouteLocationRaw } from "vue-router";

import { formatNumber } from "@muzakit/utils";

import VButton from "../base/VButton.vue";
import VIcon from "../base/VIcon.vue";
import VPageLoader from "../feedback/VPageLoader.vue";
import VFloating, { type FloatingItem } from "../overlay/VFloating.vue";

export type ITab = {
  id: number | string
  label: string
  disabled?: boolean
  icon?: string
  /** Item count drawn as a small pill after the label; not rendered when undefined (0 is). */
  count?: number
  styles?: string
  activeByDefault?: boolean
  component?: Component
  /**
   * Route location of this tab. When EVERY tab has one, VTab runs in route mode: the active tab
   * is derived from the current route, selecting a tab navigates, the URL hash is never touched
   * and no panel is rendered (the consumer renders a <RouterView> below the strip).
   */
  to?: RouteLocationRaw
};

export interface TabSelectedPayload {
  tabId: number | string
  callback: () => void
  tab?: ITab
}

const {
  useHash = true,
  tabSelectionMode = "auto",
  loading = false,
  tabs = [],
  reset = false,
  actionsTargetId = undefined,
} = defineProps<{
  tabs?: ITab[]
  loading?: boolean
  /** Selects the first tab when it flips on. */
  reset?: boolean
  useHash?: boolean // Enable/disable URL hash synchronization (default: true)
  /**
   * Tab selection mode:
   * - 'auto' (default): Tabs switch immediately on click
   * - 'controlled': Tab switching is controlled via @tab-selected callback
   *   Parent must call the provided callback to complete the switch
   */
  tabSelectionMode?: "auto" | "controlled"
  /**
   * Id for an always-rendered container in the actions area, so a component nested anywhere
   * inside the panel can put controls there with `<Teleport defer to="#<id>">`. The `tabs-right`
   * slot stays the primary channel; this is for content that lives inside the panel.
   */
  actionsTargetId?: string
}>();

const emit = defineEmits<{
  tabSelected: [payload: TabSelectedPayload]
}>();

const SKELETON_ITEM_COUNT = 3;

const router = useRouter();
const route = useRoute();
// Namespaces the tab and panel ids: a bare `tab-${id}` equals the `#tab-${id}` hash this
// component writes, so the browser would scroll to the tab on load, and two tab sets on one page
// would share ids.
const idPrefix = useId();

const tabsContainerRef = useTemplateRef<HTMLElement>("tabsContainerRef");
const navRef = useTemplateRef<HTMLElement>("nav");

// Route mode is all-or-nothing: a partly routed list cannot say which tab a route belongs to.
const isRouteMode = computed<boolean>(
  () => tabs.length > 0 && tabs.every(tab => tab.to !== undefined),
);

// Hash, then activeByDefault, then the first enabled tab. Route mode never reads the hash.
const getInitialTab = (): number | string | null => {
  if (!isRouteMode.value && useHash && route?.hash) {
    const hashTabId = route.hash.replace("#tab-", "");
    const tabFromHash = tabs.find(tab => String(tab.id) === hashTabId);
    if (tabFromHash) {
      return tabFromHash.id;
    }
  }

  const defaultTab = tabs.find(tab => tab.activeByDefault);
  return defaultTab?.id ?? tabs.find(tab => !tab.disabled)?.id ?? tabs[0]?.id ?? null;
};

const currentTabId = ref<number | string | null>(getInitialTab());
const focusedTabId = ref<number | string | null>(null);

// Overflow tabs logic
const visibleTabs = ref<ITab[]>([...tabs]);
const overflowTabs = ref<ITab[]>([]);
const moreButtonWidth = 70; // Width of icon button (48px) + small buffer
const tabWidthCache = new Map<string | number, number>();

// Route mode: a computed over the route, so back/forward moves the strip with no remount. Exact
// match by route name, else by path; then the longest tab path prefixing the current one (a
// nested page keeps its tab lit); then the first tab.
const routeTabId = computed<number | string | null>(() => {
  if (!isRouteMode.value || !router || !route) return null;

  const resolvedTabs = tabs.flatMap(
    tab => (tab.to ? [{ id: tab.id, resolved: router.resolve(tab.to) }] : []),
  );

  const exact = resolvedTabs.find(({ resolved }) => (
    route.name != null && resolved.name != null
      ? resolved.name === route.name
      : resolved.path === route.path
  ));
  if (exact) return exact.id;

  const isPrefix = (path: string) => route.path.startsWith(path.endsWith("/") ? path : `${path}/`);
  const prefixed = resolvedTabs
    .filter(({ resolved }) => isPrefix(resolved.path))
    .sort((a, b) => b.resolved.path.length - a.resolved.path.length);

  return prefixed[0]?.id ?? tabs[0]?.id ?? null;
});

// The one source for "which tab is active": the route in route mode, the local ref otherwise.
// A `currentTabId` naming no tab (tabs arrived late) falls back to hash, default, first enabled.
const activeTabId = computed<number | string | null>(() => {
  if (routeTabId.value !== null) return routeTabId.value;
  const hasCurrent = tabs.some(tab => tab.id === currentTabId.value);
  return hasCurrent ? currentTabId.value : getInitialTab();
});

const activeTab = computed<ITab | null>(() => tabs.find(t => t.id === activeTabId.value) ?? null);

// Skeleton only while there is nothing to show yet; existing tabs are never replaced by it.
const showSkeleton = computed<boolean>(() => loading && tabs.length === 0);

// Roving tabindex: one tab in the page tab order. It follows keyboard focus; until a tab has been
// focused it is the active tab, or, when that one sits in the overflow menu, the first enabled
// visible tab, so the strip is never unreachable.
const tabStopId = computed<number | string | null>(() => {
  const enabled = visibleTabs.value.filter(t => !t.disabled);
  const preferred = enabled.find(t => t.id === focusedTabId.value)
    ?? enabled.find(t => t.id === activeTabId.value)
    ?? enabled[0];
  return preferred?.id ?? null;
});

const dropdownItems = computed<FloatingItem[]>(() => {
  return overflowTabs.value.map(tab => ({
    label: tab.count !== undefined ? `${tab.label} (${formatNumber(tab.count)})` : tab.label,
    value: tab.id,
    icon: tab.icon,
    disabled: tab.disabled,
    active: tab.id === activeTabId.value,
  }));
});

const tabElementId = (tabId: number | string | null): string => `${idPrefix}-tab-${tabId}`;
const panelElementId = (tabId: number | string | null): string => `${idPrefix}-tabpanel-${tabId}`;

const isTabActive = (tabId: number | string): boolean => {
  return activeTabId.value === tabId;
};

// Route mode has no panel in this component, so there is nothing for a tab to control.
const controlledPanelId = (tabId: number | string): string | undefined => {
  return isTabActive(tabId) && !isRouteMode.value ? panelElementId(tabId) : undefined;
};

const selectTab = (tabId: number | string, updateRoute = true) => {
  const tab = tabs.find(t => t.id === tabId);

  // Skip if tab doesn't exist or is disabled
  if (!tab || tab.disabled) return;

  if (isRouteMode.value) {
    if (tab.id === activeTabId.value) return;

    const navigate = () => {
      if (tab.to !== undefined) void router?.push(tab.to);
    };

    if (tabSelectionMode === "controlled") {
      emit("tabSelected", { tabId, callback: navigate, tab });
    }
    else {
      navigate();
      emit("tabSelected", { tabId, callback: () => {}, tab });
    }
    return;
  }

  // Create callback that completes the tab switch
  const completeTabSwitch = () => {
    currentTabId.value = tabId;

    // Update URL hash only if useHash is enabled (default true)
    if (useHash && updateRoute && route && router && route.hash !== `#tab-${tabId}`) {
      router.push({
        hash: `#tab-${tabId}`,
        query: route.query,
      });
    }
  };

  if (tabSelectionMode === "controlled") {
    // Controlled mode: emit event with callback, parent controls tab switch
    emit("tabSelected", {
      tabId,
      callback: completeTabSwitch,
      tab,
    });
  }
  else {
    // Auto mode (default): switch immediately, emit for notification
    completeTabSwitch();
    emit("tabSelected", {
      tabId,
      callback: () => {}, // Already switched, callback is no-op
      tab,
    });
  }
};

// WAI-ARIA tabs with manual activation: arrows, Home and End only move focus; Enter and Space
// select through the native button click, so `tabSelectionMode="controlled"` consumers are not
// asked to confirm while the user is only browsing.
const handleTabsKeydown = (event: KeyboardEvent) => {
  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key) || !navRef.value) return;

  const buttons = Array.from(navRef.value.querySelectorAll<HTMLButtonElement>("[role=tab]"))
    .filter(el => el.getAttribute("aria-disabled") !== "true");
  if (buttons.length === 0) return;

  const index = buttons.findIndex(el => el === document.activeElement);
  let next: number;
  if (event.key === "ArrowRight") next = (index + 1) % buttons.length;
  else if (event.key === "ArrowLeft") next = (index - 1 + buttons.length) % buttons.length;
  else if (event.key === "Home") next = 0;
  else next = buttons.length - 1;

  event.preventDefault();
  buttons[next]?.focus();
};

const calculateVisibleTabs = () => {
  const containerWidth = tabsContainerRef.value?.offsetWidth ?? 0;

  // Nothing to measure against (hidden, or not laid out yet): show every tab rather than keep a
  // stale split, so tabs that arrive late are never left out of the strip.
  if (!tabsContainerRef.value || containerWidth === 0) {
    visibleTabs.value = [...tabs];
    overflowTabs.value = [];
    return;
  }

  const container = tabsContainerRef.value;

  const tabElements = container.querySelectorAll<HTMLElement>(".v-tab-btn:not(.more-button)");

  tabElements.forEach((element) => {
    const tabId = element.getAttribute("data-tab-id");
    const width = element.offsetWidth;

    if (!tabId) return;

    const tab = tabs.find(t => String(t.id) === tabId);
    if (tab && width > 0) {
      tabWidthCache.set(tab.id, width);
    }
  });

  let totalWidth = 0;
  const tabWidths: number[] = [];

  for (const tab of tabs) {
    const cached = tabWidthCache.get(tab.id);
    const tabWidth = cached || 150;
    tabWidths.push(tabWidth);
    totalWidth += tabWidth;
  }

  if (totalWidth <= containerWidth) {
    visibleTabs.value = [...tabs];
    overflowTabs.value = [];
    return;
  }

  const availableWidth = containerWidth - moreButtonWidth;

  let accumulatedWidth = 0;
  let splitIndex = 0;

  for (let i = 0; i < tabs.length; i++) {
    const tabWidth = tabWidths[i];
    const fits = accumulatedWidth + tabWidth <= availableWidth;
    if (fits) {
      accumulatedWidth += tabWidth;
      splitIndex = i + 1;
    }
    else {
      break;
    }
  }

  visibleTabs.value = tabs.slice(0, splitIndex);
  overflowTabs.value = tabs.slice(splitIndex);
};

// ResizeObserver to recalculate on container size change
let resizeObserver: ResizeObserver | null = null;
let resizeTimeout: ReturnType<typeof setTimeout> | null = null;

// Development-only report, once per instance: a mixed list silently stays out of route mode.
let warnedMixedTabs = false;
watch(() => tabs, (list) => {
  if (!import.meta.env.DEV || warnedMixedTabs) return;
  const unrouted = list.filter(tab => tab.to === undefined);
  if (unrouted.length === 0 || unrouted.length === list.length) return;
  warnedMixedTabs = true;
  console.warn(
    `[VTab] Mixed tabs: some have \`to\` and some do not, so route mode is off. Tabs without \`to\`: ${unrouted.map(tab => tab.id).join(", ")}`,
  );
}, { immediate: true });

watch(() => reset, (shouldReset) => {
  const first = tabs[0];
  if (shouldReset && first) selectTab(first.id);
});

// Watch tabs changes
watch(() => [...tabs], async () => {
  await nextTick();
  await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
  calculateVisibleTabs();
});

// React to external hash changes (e.g. router.push({ hash }) from child components)
watch(() => route?.hash, (newHash) => {
  if (isRouteMode.value || !useHash || !newHash) return;
  const hashTabId = newHash.replace("#tab-", "");
  const tab = tabs.find(t => String(t.id) === hashTabId);
  if (tab && tab.id !== activeTabId.value) {
    selectTab(tab.id, false);
  }
});

onMounted(async () => {
  const initialId = activeTabId.value;
  if (initialId !== null) {
    if (!isRouteMode.value && useHash && route && router && route.hash !== `#tab-${initialId}`) {
      router.replace({ hash: `#tab-${initialId}`, query: route.query });
    }
    emit("tabSelected", {
      tabId: initialId,
      callback: () => {},
      tab: tabs.find(t => t.id === initialId),
    });
  }

  // nextTick = Vue DOM ready, rAF = the browser has applied CSS and computed layout
  await nextTick();
  await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
  calculateVisibleTabs();

  if (tabsContainerRef.value) {
    resizeObserver = new ResizeObserver(() => {
      if (resizeTimeout) clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => calculateVisibleTabs(), 100);
    });
    resizeObserver.observe(tabsContainerRef.value);
  }
});

onBeforeUnmount(() => {
  if (resizeTimeout) {
    clearTimeout(resizeTimeout);
  }
  if (resizeObserver && tabsContainerRef.value) {
    resizeObserver.unobserve(tabsContainerRef.value);
    resizeObserver.disconnect();
  }
});

defineExpose({
  currentTabId,
  activeTabId,
  selectTab,
});
</script>

<template>
  <div class="v-tab">
    <!-- Tabs Header -->
    <div
      v-if="tabs.length > 0 || loading"
      class="v-tab__header"
    >
      <!-- Tabs List -->
      <div
        ref="tabsContainerRef"
        class="v-tab__list-wrapper"
      >
        <div class="v-tab__scroll">
          <!-- Loading Skeleton: stands in for the strip while there are no tabs yet -->
          <div
            v-if="showSkeleton"
            aria-busy="true"
            aria-label="Loading tabs"
            class="v-tab__loading"
            role="status"
          >
            <span
              v-for="item in SKELETON_ITEM_COUNT"
              :key="item"
              class="v-tab__skeleton"
            />
          </div>

          <nav
            v-else
            ref="nav"
            aria-label="Tabs navigation"
            class="v-tab__nav"
            role="tablist"
            @keydown="handleTabsKeydown"
          >
            <button
              v-for="tab in visibleTabs"
              :id="tabElementId(tab.id)"
              :key="tab.id"
              :aria-controls="controlledPanelId(tab.id)"
              :aria-disabled="tab.disabled"
              :aria-selected="isTabActive(tab.id)"
              :class="[
                {
                  'v-tab-btn--active': isTabActive(tab.id),
                  'v-tab-btn--disabled': tab.disabled,
                },
                tab.styles,
              ]"
              :data-tab-id="tab.id"
              :tabindex="tab.id === tabStopId ? 0 : -1"
              class="v-tab-btn"
              role="tab"
              type="button"
              @click="selectTab(tab.id)"
              @focus="focusedTabId = tab.id"
            >
              <slot
                v-if="!tab.icon"
                :name="`tab-icon-${tab.id}`"
              />
              <VIcon
                v-else
                :icon="tab.icon"
                class="v-tab__icon"
              />
              <span>{{ tab.label }}</span>
              <span
                v-if="tab.count !== undefined"
                class="v-tab__count"
              >{{ formatNumber(tab.count) }}</span>
            </button>
          </nav>
        </div>

        <!-- More Button -->
        <div
          v-if="overflowTabs.length > 0"
          class="v-tab__more more-button"
        >
          <VFloating
            :items="dropdownItems"
            placement="bottom-right"
            @select="selectTab"
          >
            <template #trigger>
              <VButton
                :aria-label="`${overflowTabs.length} more tabs`"
                aria-haspopup="menu"
                icon="lucide:ellipsis"
              />
            </template>
          </VFloating>
        </div>
      </div>

      <!-- Right Slot -->
      <div
        v-if="$slots['tabs-right'] || actionsTargetId"
        class="v-tab__right"
      >
        <slot
          :current-tab-id="activeTabId"
          name="tabs-right"
        />
        <!-- Teleport target: stays empty until a descendant of the panel fills it. -->
        <div
          v-if="actionsTargetId"
          :id="actionsTargetId"
          class="v-tab__actions-target"
        />
      </div>
    </div>

    <!-- Tab Content -->
    <div
      v-if="!loading && !isRouteMode"
      :id="panelElementId(activeTabId)"
      :aria-labelledby="tabElementId(activeTabId)"
      class="v-tab__panel"
      role="tabpanel"
    >
      <div class="v-tab-content-wrapper">
        <slot :name="`${activeTabId}`">
          <component
            :is="activeTab.component"
            v-if="activeTab?.component"
          />
        </slot>
      </div>
    </div>

    <!-- Loading: the panel is not mounted yet, so its empty area carries the loader -->
    <div
      v-else-if="loading && !isRouteMode"
      class="v-tab__panel-loading"
    >
      <VPageLoader />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use "../../styles/components/layout/vtab.scss";
</style>
