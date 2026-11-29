import { computed, type ComputedRef, type MaybeRefOrGetter, ref, toValue } from "vue";

export interface UseMediaLoadStateReturn {
  loaded: ComputedRef<boolean>
  failed: ComputedRef<boolean>
  onLoad: () => void
  onError: () => void
}

/**
 * Load and error state of one media URL. It remembers the URL that loaded or failed rather than
 * a flag, so a new URL starts fresh with nothing to reset.
 */
export const useMediaLoadState = (
  url: MaybeRefOrGetter<string | null>,
): UseMediaLoadStateReturn => {
  const loadedUrl = ref<string | null>(null);
  const failedUrl = ref<string | null>(null);

  const isCurrent = (value: string | null): boolean => value !== null && value === toValue(url);

  const loaded = computed<boolean>(() => isCurrent(loadedUrl.value));
  const failed = computed<boolean>(() => isCurrent(failedUrl.value));

  const onLoad = () => {
    loadedUrl.value = toValue(url);
  };

  const onError = () => {
    failedUrl.value = toValue(url);
  };

  return { loaded, failed, onLoad, onError };
};
