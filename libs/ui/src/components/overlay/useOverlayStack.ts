import { type ComputedRef, type MaybeRefOrGetter, toValue, watch } from "vue";

import { useModal } from "../../composables/useModal";

export interface UseOverlayStackReturn {
  /** The z-index to paint at: above every modal, and above any stacked overlay opened earlier. */
  zIndex: ComputedRef<number>
}

// The registry hands every open modal the same z-index, so two overlays open at once would tie
// and fall back to DOM order. The open order breaks the tie: the overlay opened last paints on top.
let sequence = 0;

// Not `useId()`: that is unique within one app only, and the registry is shared by every app on
// the page.
let instances = 0;

/**
 * Registers a controlled overlay (one whose open state is a prop or a model, not the registry's)
 * with the modal registry while it is open, so it stacks above the modal that opened it.
 *
 * The raised z-index is written into the registry entry itself, so whatever reads the registry to
 * find the topmost overlay (the fullscreen table's Escape) sees this one as on top.
 */
export const useOverlayStack = (isOpen: MaybeRefOrGetter<boolean>): UseOverlayStackReturn => {
  instances += 1;
  const { open, close, modal, zIndex } = useModal(`v-overlay-${instances}`);

  // A side effect on change: the registry is an imperative API, and nothing writes back.
  watch(
    () => toValue(isOpen),
    (value) => {
      if (!value) {
        close();
        return;
      }
      open();
      sequence += 1;
      const entry = modal.value;
      if (entry) entry.zIndex += sequence;
    },
    { immediate: true },
  );

  return { zIndex };
};
