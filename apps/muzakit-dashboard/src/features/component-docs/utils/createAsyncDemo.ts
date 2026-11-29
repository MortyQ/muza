import { defineAsyncComponent, type Component } from "vue";

import DocsDemoError from "../components/DocsDemoError.vue";
import DocsDemoLoading from "../components/DocsDemoLoading.vue";
import type { DocsSection } from "../types";

export const createAsyncDemo = (loader: DocsSection["demo"]): Component =>
  defineAsyncComponent({
    loader,
    loadingComponent: DocsDemoLoading,
    errorComponent: DocsDemoError,
    delay: 200,
  });
