<script lang="ts" setup>
import type { KeyProp } from "../types";
import { splitCode } from "../utils/splitCode";

const { props: rows } = defineProps<{
  props: ReadonlyArray<KeyProp>
}>();
</script>

<template>
  <div class="docs-key-props">
    <table class="docs-key-props__table">
      <thead>
        <tr>
          <th scope="col">
            Prop
          </th>
          <th scope="col">
            Type
          </th>
          <th scope="col">
            Default
          </th>
          <th scope="col">
            What it does
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="row in rows"
          :key="row.name"
        >
          <td><code>{{ row.name }}</code></td>
          <td><code>{{ row.type }}</code></td>
          <td>
            <code v-if="row.default">{{ row.default }}</code>
            <span v-else>–</span>
          </td>
          <td>
            <template
              v-for="(part, index) in splitCode(row.description)"
              :key="index"
            >
              <code v-if="part.code">{{ part.text }}</code>
              <template v-else>
                {{ part.text }}
              </template>
            </template>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style lang="scss" scoped>
.docs-key-props {
  overflow-x: auto;
  border: 1px solid var(--ui-border-subtle);
  border-radius: var(--ui-radius-lg);
}

.docs-key-props__table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--ui-text-base);
  line-height: var(--ui-leading-base);
  color: var(--ui-foreground-secondary);

  th,
  td {
    padding: var(--ui-space-sm) var(--ui-space-md);
    border-bottom: 1px solid var(--ui-border-subtle);
    text-align: left;
    vertical-align: top;
  }

  th {
    font-size: var(--ui-text-xs);
    line-height: var(--ui-leading-xs);
    font-weight: var(--ui-weight-strong);
    letter-spacing: var(--ui-tracking-caps);
    text-transform: uppercase;
    color: var(--ui-foreground-muted);
  }

  tbody tr:last-child td {
    border-bottom: 0;
  }

  td:first-child code {
    color: var(--ui-foreground);
  }
}

code {
  font-size: var(--ui-text-base);
}
</style>
