<script lang="ts" setup>
import { ref } from "vue";

import { VButton, VWorkspaceContext, type WorkspaceContextSection } from "@muzakit/ui";

const WORKSPACE_SECTIONS: WorkspaceContextSection[] = [
  {
    id: "partnership",
    heading: "Switch partnership",
    caption: "Partnership",
    variant: "switch",
    primary: true,
    items: [
      { id: "seller", label: "Seller Central" },
      { id: "vendor", label: "Vendor Central" },
    ],
  },
  {
    id: "admin",
    heading: "Admin",
    caption: "Admin tools",
    variant: "link",
    permission: "admin",
    items: [
      { id: "users", label: "Users and roles" },
      { id: "billing", label: "Billing", permission: "billing" },
    ],
  },
];

const workspaceActiveId = ref<string>("seller");
const workspaceCollapsed = ref(false);
const workspaceIsAdmin = ref(true);
const workspaceLog = ref("Nothing chosen yet");

const canAccessWorkspace = (permission: string): boolean =>
  permission === "admin" && workspaceIsAdmin.value;

const logWorkspace = (event: string): void => {
  workspaceLog.value = event;
  console.info(`[VWorkspaceContext] ${event}`);
};

const onWorkspaceSelect = (sectionId: string, itemId: string): void => {
  if (sectionId === "partnership") workspaceActiveId.value = itemId;
  logWorkspace(`select: ${sectionId} / ${itemId}`);
};
</script>

<template>
  <p class="text-base text-foreground-secondary">
    A switch section, an admin link section gated by <code>canAccess</code> (its "Billing"
    entry needs a permission the check never grants), a clickable head, and a menu that opens
    upwards.
  </p>
  <div class="flex flex-wrap items-center gap-3">
    <VButton
      :text="workspaceCollapsed ? 'Collapsed rail' : 'Expanded'"
      variant="secondary"
      @click="workspaceCollapsed = !workspaceCollapsed"
    />
    <VButton
      :text="workspaceIsAdmin ? 'Admin: granted' : 'Admin: denied'"
      variant="secondary"
      @click="workspaceIsAdmin = !workspaceIsAdmin"
    />
  </div>
  <div
    :class="{ 'workspace-demo__box--collapsed': workspaceCollapsed }"
    class="workspace-demo__box"
  >
    <VWorkspaceContext
      :active-id="workspaceActiveId"
      :can-access="canAccessWorkspace"
      :collapsed="workspaceCollapsed"
      :sections="WORKSPACE_SECTIONS"
      :user="{ name: 'Ada Lovelace', email: 'ada@example.com', role: 'Admin' }"
      caption="Workspace"
      head-clickable
      placement="top-left"
      @head-click="logWorkspace('head-click')"
      @logout="logWorkspace('logout')"
      @profile="logWorkspace('profile')"
      @select="onWorkspaceSelect"
      @switch="(id) => logWorkspace(`switch: ${id}`)"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    Last event: {{ workspaceLog }}
  </p>
</template>

<style scoped>
.workspace-demo__box {
  width: 15rem;
  padding: var(--ui-space-sm);
  border: 1px solid var(--ui-border-subtle);
  border-radius: var(--ui-radius-lg);
  background-color: var(--ui-surface);
}

.workspace-demo__box--collapsed {
  width: auto;
  align-self: flex-start;
}
</style>
