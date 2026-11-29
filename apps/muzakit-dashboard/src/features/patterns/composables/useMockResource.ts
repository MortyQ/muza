import { ref, shallowRef } from "vue";

import type { UseMockResourceReturn } from "../types";
import { mockDelay } from "../utils/mockDelay";

/**
 * A stand-in for one `useApi` read: `data` / `loading` / `error` refs, resolved from memory after
 * a delay. Only the latest `run` may write, so a slow earlier call can never overwrite a newer one.
 */
export const useMockResource = <P, T>(
  resolve: (params: P) => T,
  initialLoading = false,
): UseMockResourceReturn<T, P> => {
  const data = shallowRef<T | null>(null);
  const loading = ref(initialLoading);
  const error = ref<Error | null>(null);

  let latest = 0;

  const run = async (params: P): Promise<void> => {
    const ticket = ++latest;

    loading.value = true;
    error.value = null;
    await mockDelay();

    if (ticket !== latest) return;

    try {
      data.value = resolve(params);
    }
    catch (failure) {
      error.value = failure instanceof Error ? failure : new Error(String(failure));
    }
    loading.value = false;
  };

  return { data, loading, error, run };
};
