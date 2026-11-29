<script setup lang="ts">
import { computed, useTemplateRef, watch } from "vue";

import VFloating from "../../../overlay/VFloating.vue";
import { useWorkspaceContext } from "../../composables/useWorkspaceContext";
import type {
  WorkspaceContextEntry,
  WorkspaceContextGroup,
  WorkspaceContextItem,
  WorkspaceContextPlacement,
  WorkspaceContextSection,
  WorkspaceContextUser,
} from "../../types/workspaceContext";

import WorkspaceContextMenu from "./WorkspaceContextMenu.vue";
import WorkspaceContextTrigger from "./WorkspaceContextTrigger.vue";

const {
  items = undefined,
  activeId = null,
  activeLabel: activeLabelOverride = undefined,
  caption,
  switchHeading = "",
  sections = undefined,
  canAccess = undefined,
  user,
  collapsed = false,
  placement = "bottom-left",
  switching = false,
  headClickable = false,
} = defineProps<{
  /** Single-list format: one switchable list, shown only with two or more entries */
  items?: ReadonlyArray<WorkspaceContextItem>
  /** Single-list format: the active item. Sectioned format: the menu-wide active entry */
  activeId?: string | null
  /** Overrides the label looked up from the entries (e.g. an authoritative name fetched separately) */
  activeLabel?: string
  /** Second line of the menu head */
  caption: string
  /** Heading of the single list */
  switchHeading?: string
  /** Sectioned format: ordered groups, each under its own heading. Wins over `items` */
  sections?: ReadonlyArray<WorkspaceContextSection>
  /** Host permission check for `permission` on sections and entries; absent = hidden */
  canAccess?: (permission: string) => boolean
  user: WorkspaceContextUser | null
  /** Icon-only rail: the tile alone, the rest lives in the menu */
  collapsed?: boolean
  placement?: WorkspaceContextPlacement
  switching?: boolean
  /** Makes the menu head a button that emits `head-click` */
  headClickable?: boolean
}>();

const emit = defineEmits<{
  switch: [id: string]
  select: [sectionId: string, itemId: string]
  profile: []
  "head-click": []
  logout: []
}>();

defineSlots<{
  "menu-footer"?: () => unknown
}>();

const { groups, head, activeLabel, headInitials } = useWorkspaceContext({
  items: () => items,
  sections: () => sections,
  activeId: () => activeId,
  activeLabel: () => activeLabelOverride,
  caption: () => caption,
  switchHeading: () => switchHeading,
  canAccess: () => canAccess,
  user: () => user,
});

const floating = useTemplateRef<{ close: () => void }>("floating");

const isUp = computed<boolean>(() => placement.startsWith("top"));
const isRight = computed<boolean>(() => placement.endsWith("right"));

// The menu closes first so the action never runs against an open popover
const run = (action: () => void) => {
  floating.value?.close();
  action();
};

const onPick = (group: WorkspaceContextGroup, entry: WorkspaceContextEntry) => {
  run(() => {
    if (sections !== undefined) emit("select", group.id, entry.id);
    else emit("switch", entry.id);
  });
};

// Dev-only misuse reports: the component still renders, so these never throw
watch(
  [() => sections, () => items, groups],
  () => {
    if (!import.meta.env.DEV || sections === undefined) return;

    if (items !== undefined) {
      console.warn("[VWorkspaceContext] Both `sections` and `items` were given; `sections` wins.");
    }

    const seen = new Set<string>();
    for (const entry of groups.value.flatMap(group => group.entries)) {
      if (seen.has(entry.id)) {
        console.warn(`[VWorkspaceContext] Duplicate item id "${entry.id}" across sections.`);
      }
      seen.add(entry.id);
    }
  },
  { immediate: true },
);
</script>

<template>
  <VFloating
    ref="floating"
    :class="{ 'v-workspace-context--collapsed': collapsed }"
    :placement
    class="v-workspace-context"
    content-class="v-workspace-context-floating"
    unstyled
  >
    <template #trigger="{ isOpen }">
      <WorkspaceContextTrigger
        :active-label
        :collapsed
        :head-initials
        :head-tile="head.tile"
        :open="isOpen"
        :switching
        :user
      />
    </template>

    <template #content>
      <WorkspaceContextMenu
        :active-label
        :groups
        :head
        :head-clickable
        :head-initials
        :right="isRight"
        :switching
        :up="isUp"
        :user
        @head-click="run(() => emit('head-click'))"
        @logout="run(() => emit('logout'))"
        @pick="onPick"
        @profile="run(() => emit('profile'))"
      >
        <template #menu-footer>
          <slot name="menu-footer" />
        </template>
      </WorkspaceContextMenu>
    </template>
  </VFloating>
</template>

<!--
  teleported: VFloating renders the content wrapper itself and moves it to <body>, so it carries
  no scope id of this component. Unscoped on purpose.
-->
<style lang="scss">
@use "../../../../styles/components/navigation-sidebar/vworkspacecontext-floating.scss";
</style>

<style lang="scss" scoped>
@use "../../../../styles/components/navigation-sidebar/vworkspacecontext.scss";
</style>
