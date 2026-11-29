import { onBeforeUnmount, onMounted, ref, toValue, watch, type MaybeRefOrGetter } from "vue";

import { useRoute, useRouter } from "vue-router";

import type { UseActiveSectionReturn } from "../types";

// A section is "in view" while it crosses the band between the page header and 60% down the
// viewport; the first such section in page order is the active one.
const OBSERVER_MARGIN = "-80px 0px -60% 0px";

export const useActiveSection = (
  ids: MaybeRefOrGetter<ReadonlyArray<string>>,
): UseActiveSectionReturn => {
  const route = useRoute();
  const router = useRouter();

  const activeId = ref<string | null>(null);
  const visible = new Set<string>();
  let observer: IntersectionObserver | null = null;

  const behavior = (): ScrollBehavior =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  const scrollToHash = (hash: string): void => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    target?.scrollIntoView({ behavior: behavior(), block: "start" });
  };

  const scrollToSection = (id: string): void => {
    void router.replace({ hash: `#${id}` });
  };

  const pickActive = (): void => {
    const first = toValue(ids).find(id => visible.has(id));
    if (first) activeId.value = first;
  };

  const observe = (): void => {
    observer?.disconnect();
    visible.clear();

    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      }
      pickActive();
    }, { rootMargin: OBSERVER_MARGIN });

    for (const id of toValue(ids)) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
  };

  watch(() => route.hash, hash => scrollToHash(hash));
  watch(() => toValue(ids).join(), observe, { flush: "post" });

  onMounted(() => {
    observe();
    if (route.hash) scrollToHash(route.hash);
    else activeId.value = toValue(ids)[0] ?? null;
  });

  onBeforeUnmount(() => observer?.disconnect());

  return { activeId, scrollToSection };
};
