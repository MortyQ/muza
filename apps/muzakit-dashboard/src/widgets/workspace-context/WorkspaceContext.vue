<script lang="ts" setup>
import { computed } from "vue";

import { storeToRefs } from "pinia";
import { useRouter } from "vue-router";

import { VWorkspaceContext, type WorkspaceContextUser } from "@muzakit/ui";

import { RouteNames } from "@/app/routes/types/names";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { useWorkspaceStore } from "@/shared/store/useWorkspaceStore";

const { collapsed = false } = defineProps<{
  /** Icon-only rail: the mode tile alone, the rest lives in the menu */
  collapsed?: boolean
}>();

const router = useRouter();
const authStore = useAuthStore();
const workspaceStore = useWorkspaceStore();

const { user } = storeToRefs(authStore);
const { modes, activeModeId, activeMode, switching } = storeToRefs(workspaceStore);

const contextUser = computed<WorkspaceContextUser | null>(() => {
  if (!user.value) return null;
  const { name, email, role, avatar } = user.value;
  return { name, email, role, avatar };
});

const goToProfile = (): void => {
  router.push({ name: RouteNames.SETTINGS_PROFILE });
};
</script>

<template>
  <VWorkspaceContext
    :active-id="activeModeId"
    :caption="activeMode.description"
    :collapsed
    :items="modes"
    :switching
    :user="contextUser"
    switch-heading="Switch mode"
    @logout="authStore.logout"
    @profile="goToProfile"
    @switch="workspaceStore.switchMode"
  />
</template>
