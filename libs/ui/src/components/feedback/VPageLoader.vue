<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref } from "vue";

import {
  PAGE_LOADER_DRIFT_MS,
  PAGE_LOADER_LOOP_MS,
  isPageLoaderHandover,
  pageLoaderEntered,
  pageLoaderLeft,
} from "./VPageLoader.utils";

export type PageLoaderPlacement = "window" | "fill";

/**
 * Stands in for a whole page or a content box while it loads: a small page that builds itself,
 * clears and builds again. It holds back for `delay` ms so a fast wait never flashes it, and a
 * loader that replaces another one (an outer layout's, then an inner layout's) shows at once and
 * continues the same frame.
 *
 * @example
 * ```vue
 * <VPageLoader v-if="!ready" title="Loading your filters" placement="window" />
 * ```
 */
const {
  title = "Loading",
  eyebrow = null,
  description = null,
  placement = "fill",
  delay = 150,
} = defineProps<{
  /** The main line and the accessible text. */
  title?: string
  /** Small accent line above the title. */
  eyebrow?: string | null
  /** Muted line below the title. */
  description?: string | null
  /** `window`: fixed over the whole window; `fill`: fills the box it is put in. */
  placement?: PageLoaderPlacement
  /** ms before it shows, so a fast wait never flashes it. */
  delay?: number
}>();

// performance.now() has one origin for the whole page, so every loader mounted at any time
// derives the same phase and a replacement continues the frame the previous one was on.
const now = performance.now();
const phaseStyle = {
  "--v-page-loader-offset": `${-(now % PAGE_LOADER_LOOP_MS)}ms`,
  "--v-page-loader-drift-offset": `${-(now % PAGE_LOADER_DRIFT_MS)}ms`,
};

const isShown = ref(false);
let holdTimer: ReturnType<typeof setTimeout> | null = null;

const show = () => {
  holdTimer = null;
  isShown.value = true;
  pageLoaderEntered();
};

onMounted(() => {
  if (isPageLoaderHandover()) {
    show();
    return;
  }
  holdTimer = setTimeout(show, delay);
});

onBeforeUnmount(() => {
  if (holdTimer !== null) clearTimeout(holdTimer);
  if (isShown.value) pageLoaderLeft();
});
</script>

<template>
  <section
    :class="`v-page-loader--${placement}`"
    :data-state="isShown ? 'shown' : 'holding'"
    :style="phaseStyle"
    aria-live="polite"
    class="v-page-loader"
    role="status"
  >
    <span
      aria-hidden="true"
      class="v-page-loader__glow"
    />

    <div class="v-page-loader__body">
      <div
        aria-hidden="true"
        class="v-page-loader__page"
      >
        <span class="v-page-loader__rail">
          <span class="v-page-loader__rail-item" />
          <span class="v-page-loader__rail-item" />
          <span class="v-page-loader__rail-item" />
          <span class="v-page-loader__rail-item" />
        </span>
        <span class="v-page-loader__block v-page-loader__heading" />
        <span
          v-for="tile in 3"
          :key="tile"
          :class="`v-page-loader__tile--${tile}`"
          class="v-page-loader__block v-page-loader__tile"
        >
          <span class="v-page-loader__figure" />
          <span class="v-page-loader__caption-bar" />
        </span>
        <span class="v-page-loader__block v-page-loader__chart">
          <svg
            preserveAspectRatio="none"
            viewBox="0 0 200 60"
          >
            <path
              class="v-page-loader__area"
              d="M0 48 C 25 44 35 30 60 32 S 100 46 125 26 S 170 14 200 8 L200 60 L0 60 Z"
            />
            <path
              class="v-page-loader__line"
              d="M0 48 C 25 44 35 30 60 32 S 100 46 125 26 S 170 14 200 8"
            />
            <circle
              class="v-page-loader__dot"
              cx="200"
              cy="8"
              r="4"
            />
          </svg>
        </span>
        <span class="v-page-loader__tick">
          <svg
            fill="none"
            height="14"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="3"
            viewBox="0 0 24 24"
            width="14"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
      </div>

      <div class="v-page-loader__text">
        <span
          v-if="eyebrow"
          :key="eyebrow"
          aria-hidden="true"
          class="v-page-loader__eyebrow"
        >{{ eyebrow }}</span>
        <span
          :key="title"
          class="v-page-loader__title"
        >{{ title }}</span>
        <span
          v-if="description"
          :key="description"
          aria-hidden="true"
          class="v-page-loader__description"
        >{{ description }}</span>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use "../../styles/components/feedback/vpageloader.scss";
</style>
