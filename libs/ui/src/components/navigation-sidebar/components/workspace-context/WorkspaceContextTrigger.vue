<script setup lang="ts">
import { computed } from "vue";

import VAvatar from "../../../base/VAvatar.vue";
import VIcon from "../../../base/VIcon.vue";
import type { WorkspaceContextUser } from "../../types/workspaceContext";

import WorkspaceContextTile from "./WorkspaceContextTile.vue";

const { activeLabel, headInitials, headTile, user, collapsed, switching, open } = defineProps<{
  activeLabel: string
  headInitials: string
  headTile: number
  user: WorkspaceContextUser | null
  collapsed: boolean
  switching: boolean
  open: boolean
}>();

const userLine = computed<string>(() => {
  if (!user) return "";
  const name = user.displayName ?? user.name;
  return user.role ? `${name} · ${user.role}` : name;
});

// The collapsed rail shows initials only, so the label names the button there (`aria-label`).
</script>

<template>
  <button
    :aria-expanded="open"
    :aria-label="collapsed && activeLabel ? activeLabel : undefined"
    :class="{
      'v-workspace-context__trigger--open': open,
      'v-workspace-context__trigger--collapsed': collapsed,
    }"
    :title="collapsed ? activeLabel : undefined"
    aria-haspopup="menu"
    class="v-workspace-context__trigger"
    type="button"
  >
    <WorkspaceContextTile
      :initials="headInitials"
      :tile="headTile"
    />

    <!-- Text, avatar and chevron fade back in only after the sidebar has finished
         widening, so they never reflow inside a rail that is still growing. -->
    <Transition name="v-workspace-context-fade">
      <span
        v-if="!collapsed"
        class="v-workspace-context__trigger-text"
      >
        <span class="v-workspace-context__trigger-label">{{ activeLabel }}</span>
        <span
          v-if="user"
          class="v-workspace-context__trigger-user"
        >
          {{ userLine }}
        </span>
      </span>
    </Transition>

    <Transition name="v-workspace-context-fade">
      <VAvatar
        v-if="!collapsed && user"
        :avatar="user.avatar ?? undefined"
        :name="user.name"
        shape="square"
        size="sm"
      />
    </Transition>

    <Transition name="v-workspace-context-fade">
      <VIcon
        v-if="!collapsed"
        :loading="switching"
        :size="14"
        class="v-workspace-context__trigger-chevron"
        icon="lucide:chevron-down"
      />
    </Transition>
  </button>
</template>

<style lang="scss" scoped>
@use "../../../../styles/components/navigation-sidebar/workspace-context/trigger";
</style>
