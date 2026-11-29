<script lang="ts" setup>
import { computed } from "vue";

import type { DocsTemplate } from "../types";
import { createAsyncDemo } from "../utils/createAsyncDemo";
import { blockId, templateBlocks, templateSlug } from "../utils/templateBlocks";

import DocsBlock from "./DocsBlock.vue";
import DocsHeader from "./DocsHeader.vue";
import DocsKeyProps from "./DocsKeyProps.vue";
import DocsUsage from "./DocsUsage.vue";

const { template } = defineProps<{
  template: DocsTemplate
}>();

const blocks = computed(() => templateBlocks(template));

const demos = computed(() => ({
  variants: template.variants ? createAsyncDemo(template.variants) : null,
  sizes: template.sizes ? createAsyncDemo(template.sizes) : null,
  states: template.states ? createAsyncDemo(template.states) : null,
}));
</script>

<template>
  <div class="docs-component">
    <DocsHeader
      :id="templateSlug(template)"
      :component="template.component"
      :import-line="template.importLine"
      :purpose="template.purpose"
    />

    <p
      v-if="template.coming"
      class="docs-component__note"
    >
      Variants, sizes and states are still to come for this component.
    </p>

    <template
      v-for="block in blocks"
      :key="block.key"
    >
      <DocsBlock
        :id="blockId(template, block.key)"
        :title="block.title"
      >
        <DocsUsage
          v-if="block.key === 'usage' && template.usage"
          :usage="template.usage"
        />
        <DocsKeyProps
          v-else-if="block.key === 'props'"
          :props="template.props"
        />
        <component
          :is="demos[block.key]"
          v-else-if="block.key === 'variants' || block.key === 'sizes' || block.key === 'states'"
        />
      </DocsBlock>
    </template>
  </div>
</template>

<style lang="scss" scoped>
.docs-component {
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-xl);
  min-width: 0;
}

.docs-component__note {
  margin: 0;
  padding: var(--ui-space-sm) var(--ui-space-md);
  border-radius: var(--ui-radius);
  background-color: var(--ui-surface-sunken);
  font-size: var(--ui-text-base);
  line-height: var(--ui-leading-base);
  color: var(--ui-foreground-secondary);
}
</style>
