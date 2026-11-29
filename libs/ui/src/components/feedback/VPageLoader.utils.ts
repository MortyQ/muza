// Shared by every VPageLoader on the page. Two loaders in a row (e.g. the app shell's, then a
// layout's) are separate component instances, so "was one just visible?" can only live outside
// them. It lets the second skip its show delay and continue instead of flashing in again.

/** Length of the build/clear loop in ms; `--v-page-loader-loop` in vpageloader.scss equals it. */
export const PAGE_LOADER_LOOP_MS = 3200;

/** One full out-and-back of the glow drift; vpageloader.scss runs each way for half of it. */
export const PAGE_LOADER_DRIFT_MS = 18000;

/** A loader that mounts within this long after another left counts as its continuation. */
const HANDOVER_MS = 200;

let visibleCount = 0;
let lastLeftAt = Number.NEGATIVE_INFINITY;

export const pageLoaderEntered = (): void => {
  visibleCount += 1;
};

export const pageLoaderLeft = (): void => {
  visibleCount = Math.max(0, visibleCount - 1);
  lastLeftAt = performance.now();
};

export const isPageLoaderHandover = (): boolean =>
  visibleCount > 0 || performance.now() - lastLeftAt < HANDOVER_MS;

/** Test seam: forgets every loader seen so far. */
export const resetPageLoaderPresence = (): void => {
  visibleCount = 0;
  lastLeftAt = Number.NEGATIVE_INFINITY;
};
