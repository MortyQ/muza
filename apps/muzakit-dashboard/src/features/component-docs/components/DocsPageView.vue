<script lang="ts" setup>
import { computed } from "vue";

import { useActiveSection } from "../composables/useActiveSection";
import { DOCS_FAMILIES, DOCS_SECTIONS } from "../constants";
import type {
  DocsFamily, DocsFamilyId, DocsOutlineEntry, DocsPage, DocsSection as Section,
} from "../types";
import { createAsyncDemo } from "../utils/createAsyncDemo";
import { buildOutline } from "../utils/templateBlocks";

import DocsComponentPage from "./DocsComponentPage.vue";
import DocsOnThisPage from "./DocsOnThisPage.vue";
import DocsSection from "./DocsSection.vue";

const { family, page } = defineProps<{
  family: DocsFamilyId
  /** Id of one of the family's pages */
  page: string
}>();

const familyInfo = computed<DocsFamily | undefined>(
  () => DOCS_FAMILIES.find(item => item.id === family),
);

const pageInfo = computed<DocsPage | undefined>(
  () => familyInfo.value?.pages.find(item => item.id === page),
);

const sections = computed<Section[]>(() =>
  (pageInfo.value?.sections ?? []).flatMap(
    id => DOCS_SECTIONS.filter(section => section.id === id),
  ),
);

const demos = computed(() => sections.value.map(section => ({
  section,
  component: createAsyncDemo(section.demo),
})));

const outline = computed<DocsOutlineEntry[]>(
  () => (pageInfo.value ? buildOutline(pageInfo.value, sections.value) : []),
);

const title = computed<string>(() => {
  const parts = [familyInfo.value?.title, pageInfo.value?.group, pageInfo.value?.title];
  return parts.filter(Boolean).join(" · ");
});

const { activeId, scrollToSection } = useActiveSection(() => outline.value.map(({ id }) => id));
</script>

<template>
  <div class="docs-page">
    <header class="docs-page__header">
      <h1 class="docs-page__title">
        {{ title }}
      </h1>
      <p class="docs-page__intro">
        {{ pageInfo?.intro }}
      </p>
    </header>

    <div class="docs-page__layout">
      <DocsOnThisPage
        :active-id
        :entries="outline"
        class="docs-page__aside"
        @select="scrollToSection"
      />

      <div class="docs-page__sections">
        <DocsComponentPage
          v-for="template in pageInfo?.templates ?? []"
          :key="`${page}-${template.component}`"
          :template
        />

        <p
          v-if="sections.length"
          class="docs-page__note"
        >
          Variants, sizes and states are still to come for this page. The existing demos are below.
        </p>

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

.docs-page__note {
  margin: 0;
  padding: var(--ui-space-sm) var(--ui-space-md);
  border-radius: var(--ui-radius);
  background-color: var(--ui-surface-sunken);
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
