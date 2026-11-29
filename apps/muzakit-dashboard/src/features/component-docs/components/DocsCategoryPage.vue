<script lang="ts" setup>
import { computed } from "vue";

import { useActiveSection } from "../composables/useActiveSection";
import { DOCS_CATEGORIES, DOCS_SECTIONS } from "../constants";
import type { DocsCategory, DocsCategoryInfo, DocsPageInfo, DocsSection as Section } from "../types";
import { createAsyncDemo } from "../utils/createAsyncDemo";

import DocsOnThisPage from "./DocsOnThisPage.vue";
import DocsSection from "./DocsSection.vue";

const { category, page = undefined } = defineProps<{
  category: DocsCategory
  /** Id of one of the category's pages; omitted for a category on a single page */
  page?: string
}>();

const info = computed<DocsCategoryInfo | undefined>(
  () => DOCS_CATEGORIES.find(item => item.id === category),
);

const pageInfo = computed<DocsPageInfo | undefined>(
  () => info.value?.pages?.find(item => item.id === page),
);

const sections = computed<Section[]>(() => {
  const all = DOCS_SECTIONS[category];
  const ids = pageInfo.value?.sections;
  if (!ids) return all;
  return ids.flatMap(id => all.filter(section => section.id === id));
});

const demos = computed(() => sections.value.map(section => ({
  section,
  component: createAsyncDemo(section.demo),
})));

const { activeId, scrollToSection } = useActiveSection(() => sections.value.map(({ id }) => id));
</script>

<template>
  <div class="docs-page">
    <header class="docs-page__header">
      <h1 class="docs-page__title">
        {{ pageInfo ? `${info?.title} · ${pageInfo.title}` : info?.title }}
      </h1>
      <p class="docs-page__intro">
        {{ pageInfo?.intro ?? info?.intro }}
      </p>
    </header>

    <div class="docs-page__layout">
      <DocsOnThisPage
        :active-id
        :sections
        class="docs-page__aside"
        @select="scrollToSection"
      />

      <div class="docs-page__sections">
        <DocsSection
          v-for="{ section, component } in demos"
          :id="section.id"
          :key="section.id"
          :name="section.name"
          :summary="section.summary"
        >
          <component :is="component" />
        </DocsSection>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.docs-page {
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-xl);
  padding: var(--ui-space-2xl) 0;
  max-width: 1400px; /* literal: reading width of the guide */
}

.docs-page__header {
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-xs);
}

.docs-page__title {
  margin: 0;
  font-size: var(--ui-text-xl);
  line-height: var(--ui-leading-xl);
  font-weight: var(--ui-weight-strong);
  color: var(--ui-foreground);
}

.docs-page__intro {
  margin: 0;
  font-size: var(--ui-text-base);
  line-height: var(--ui-leading-base);
  color: var(--ui-foreground-secondary);
}

.docs-page__layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--ui-space-xl);
  align-items: start;
}

.docs-page__sections {
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-4xl);
  min-width: 0;
}

@media (min-width: 1280px) {
  .docs-page__layout {
    grid-template-columns: minmax(0, 1fr) 14rem; /* literal: width of the on-page column */
  }

  .docs-page__aside {
    position: sticky;
    top: var(--ui-space-xl);
    order: 2;
  }
}
</style>
