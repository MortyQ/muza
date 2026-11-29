<script lang="ts" setup>
import { VTable, useLinkedTables } from "@muzakit/ui";

import { salesColumns, salesData } from "./salesData";

// is mirrored in the other.
const linkA = useLinkedTables("demo-linked", ["demo-linked-b"]);
const linkB = useLinkedTables("demo-linked-b", ["demo-linked"]);
</script>

<template>
  <VTable
    v-bind="linkA.link"
    :columns="salesColumns"
    :data="salesData"
    :height="240"
    :virtualized="false"
    highlight
  />
  <VTable
    v-bind="linkB.link"
    :columns="salesColumns"
    :data="salesData"
    :height="240"
    :virtualized="false"
    highlight
  />
</template>
