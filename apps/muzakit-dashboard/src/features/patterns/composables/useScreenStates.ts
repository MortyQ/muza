import { ref } from "vue";

import type { ScreenState, UseScreenStatesReturn } from "../types";
import { mockDelay } from "../utils/mockDelay";

export const useScreenStates = (): UseScreenStatesReturn => {
  const state = ref<ScreenState>("content");

  const reload = async (): Promise<void> => {
    state.value = "loading";
    await mockDelay();

    // The reader may have picked another state while it loaded; do not override that.
    if (state.value === "loading") state.value = "content";
  };

  return { state, reload };
};
