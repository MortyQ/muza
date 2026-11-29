<script lang="ts" setup>
import { ref } from "vue";

import { VButton, VInput } from "@muzakit/ui";

const text = ref("");
const withIcon = ref("");
const search = ref("");
const password = ref("");
const quantity = ref<string | number | undefined>(undefined);
const notes = ref("");
const required = ref("");
const coupon = ref("");
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] items-start gap-4">
    <VInput
      v-model="text"
      name="Text"
    />
    <VInput
      v-model="withIcon"
      icon="lucide:mail"
      name="With an icon"
      type="email"
    />
    <VInput
      v-model="search"
      name="Search"
      type="search"
    />
    <VInput
      v-model="password"
      name="Password"
      type="password"
    />
    <VInput
      v-model="quantity"
      name="Number"
      type="number"
    />
    <VInput
      v-model="required"
      name="Required"
      required
    />
    <VInput
      v-model="notes"
      :rows="3"
      name="Textarea"
      textarea
    />
  </div>
  <p class="text-xs text-foreground-muted">
    The label floats above the value. A required field carries a marker after its label, and a
    search field draws its own icon.
  </p>

  <div class="flex max-w-sm items-start">
    <VInput
      v-model="coupon"
      attached-end
      class="flex-1"
      name="Coupon code"
    />
    <VButton
      text="Apply"
      variant="neutral"
    />
  </div>
  <p class="text-xs text-foreground-muted">
    <code>attachedEnd</code> squares the field's end corners so a button sits flush against it.
  </p>
</template>
