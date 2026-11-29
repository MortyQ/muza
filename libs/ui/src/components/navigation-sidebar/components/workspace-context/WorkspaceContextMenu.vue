<script setup lang="ts">
import { formatInitials } from "@muzakit/utils";

import VAvatar from "../../../base/VAvatar.vue";
import VIcon from "../../../base/VIcon.vue";
import type {
  WorkspaceContextEntry,
  WorkspaceContextGroup,
  WorkspaceContextHead,
  WorkspaceContextUser,
} from "../../types/workspaceContext";

import WorkspaceContextTile from "./WorkspaceContextTile.vue";

const {
  activeLabel,
  head,
  headInitials,
  groups,
  user,
  switching,
  headClickable,
  up,
  right,
} = defineProps<{
  activeLabel: string
  head: WorkspaceContextHead
  headInitials: string
  groups: ReadonlyArray<WorkspaceContextGroup>
  user: WorkspaceContextUser | null
  switching: boolean
  headClickable: boolean
  /** Opens above the trigger: grows from the bottom corner */
  up: boolean
  /** Aligned to the trigger's right edge: grows from the right corner */
  right: boolean
}>();

const emit = defineEmits<{
  pick: [group: WorkspaceContextGroup, entry: WorkspaceContextEntry]
  profile: []
  "head-click": []
  logout: []
}>();

const isDisabled = (group: WorkspaceContextGroup, entry: WorkspaceContextEntry): boolean =>
  (group.variant === "switch" && entry.active) || switching;
</script>

<template>
  <div
    :class="{ 'v-workspace-context__menu--up': up, 'v-workspace-context__menu--right': right }"
    class="v-workspace-context__menu"
  >
    <component
      :is="headClickable ? 'button' : 'div'"
      :class="{ 'v-workspace-context__head--button': headClickable }"
      :type="headClickable ? 'button' : undefined"
      class="v-workspace-context__head"
      @click="headClickable && emit('head-click')"
    >
      <WorkspaceContextTile
        :initials="headInitials"
        :tile="head.tile"
        size="lg"
      />
      <span class="v-workspace-context__text">
        <span class="v-workspace-context__title">{{ activeLabel }}</span>
        <span class="v-workspace-context__caption">{{ head.caption }}</span>
      </span>
      <VIcon
        v-if="headClickable"
        :size="14"
        class="v-workspace-context__arrow"
        icon="lucide:chevron-right"
      />
    </component>

    <div
      v-for="group in groups"
      :key="group.id"
      class="v-workspace-context__section"
    >
      <p class="v-workspace-context__heading">
        {{ group.heading }}
      </p>
      <button
        v-for="entry in group.entries"
        :key="entry.id"
        :aria-current="entry.active ? 'true' : undefined"
        :disabled="isDisabled(group, entry)"
        class="v-workspace-context__item"
        type="button"
        @click="emit('pick', group, entry)"
      >
        <WorkspaceContextTile
          :initials="formatInitials(entry.label) || '?'"
          :tile="entry.tile"
          size="sm"
        />
        <span class="v-workspace-context__label">{{ entry.label }}</span>
        <VIcon
          v-if="group.variant === 'switch' && entry.active"
          :size="15"
          class="v-workspace-context__check"
          icon="lucide:check"
        />
        <VIcon
          v-else-if="group.variant === 'link'"
          :size="14"
          class="v-workspace-context__arrow"
          icon="lucide:chevron-right"
        />
      </button>
    </div>

    <div class="v-workspace-context__section">
      <button
        v-if="user"
        class="v-workspace-context__item v-workspace-context__item--user"
        type="button"
        @click="emit('profile')"
      >
        <VAvatar
          :avatar="user.avatar ?? undefined"
          :name="user.name"
          shape="square"
          size="md"
        />
        <span class="v-workspace-context__text">
          <span class="v-workspace-context__title">{{ user.name }}</span>
          <span
            v-if="user.email"
            class="v-workspace-context__caption"
          >{{ user.email }}</span>
        </span>
        <VIcon
          :size="14"
          class="v-workspace-context__arrow"
          icon="lucide:chevron-right"
        />
      </button>

      <button
        class="v-workspace-context__item v-workspace-context__item--danger"
        type="button"
        @click="emit('logout')"
      >
        <VIcon
          :size="15"
          icon="lucide:log-out"
        />
        <span class="v-workspace-context__label">Log out</span>
      </button>
    </div>

    <slot name="menu-footer" />
  </div>
</template>

<style lang="scss" scoped>
@use "../../../../styles/components/navigation-sidebar/workspace-context/menu";
</style>
