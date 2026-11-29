<script lang="ts" setup>
import { storeToRefs } from "pinia";

import { VAvatar } from "@muzakit/ui";

import { useAuthStore } from "@/features/auth/store/useAuthStore";

const { user } = storeToRefs(useAuthStore());
</script>

<template>
  <div class="mx-auto flex max-w-xl flex-col gap-6 py-8">
    <h1 class="text-xl font-semibold text-foreground">
      Profile
    </h1>

    <div
      v-if="user"
      class="flex items-center gap-4"
    >
      <VAvatar
        :avatar="user.avatar"
        :name="user.name"
        size="xl"
      />

      <dl class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
        <dt class="text-foreground-muted">
          Name
        </dt>
        <dd class="text-foreground">
          {{ user.name }}
        </dd>
        <dt class="text-foreground-muted">
          Email
        </dt>
        <dd class="text-foreground">
          {{ user.email }}
        </dd>
        <dt class="text-foreground-muted">
          Role
        </dt>
        <dd class="text-foreground">
          {{ user.role }}
        </dd>
      </dl>
    </div>
  </div>
</template>
