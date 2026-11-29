<script lang="ts" setup>
import { computed, ref, useAttrs, useSlots, useTemplateRef, watch, type Slots } from "vue";

import { type ModelValue, type UIConfig, VueDatePicker } from "@vuepic/vue-datepicker";

import "@vuepic/vue-datepicker/dist/main.css";

import type { FieldValidation } from "../../types/validation";
import { isFieldRequired } from "../../utils/required";
import VIcon from "../base/VIcon.vue";

defineOptions({
  inheritAttrs: false,
});

const {
  name = "",
  helperText = "",
  validation = undefined,
  size = undefined,
  icon = "lucide:calendar",
  autoApply = true,
  clearable = false,
  width = undefined,
  required = undefined,
} = defineProps<{
  /** Label for the datepicker (wrapper UI) */
  name?: string
  /** Helper text below input (wrapper UI) */
  helperText?: string
  /** Validation object (Vuelidate compatible) */
  validation?: FieldValidation
  /** Size variant: sm / md / lg */
  /**
   * 28 / 32 / 40px. Left unset the control keeps the chrome's natural 30px,
   * which is what every other control in a toolbar row stands at.
   */
  size?: "sm" | "md" | "lg"
  /** Icon to display in the input */
  icon?: string
  /** Auto apply selection (no confirm button) */
  autoApply?: boolean
  clearable?: boolean
  width?: string
  /**
   * Marks the field required: an asterisk after the label and `aria-required` on the input.
   * Left unset it is inferred from a `required` rule on `validation`; `false` hides it.
   */
  required?: boolean
}>();

const model = defineModel<ModelValue>();
const slots: Slots = useSlots();
const attrs = useAttrs();

const container = useTemplateRef<HTMLElement>("container");

// The menu takes focus off the input while it is open, so `:focus-within`
// alone would drop the focused border the moment the calendar appears.
const isOpen = ref(false);

const hasValue = computed<boolean>(() =>
  Array.isArray(model.value) ? model.value.some(v => v != null) : model.value != null,
);

const isDisabled = computed<boolean>(() => attrs.disabled === "" || attrs.disabled === true);

// An inline calendar is part of the page, so only the popup menu goes to <body>.
const isInline = computed<boolean>(() => attrs.inline !== undefined && attrs.inline !== false);

const isRequired = computed<boolean>(() => isFieldRequired(required, validation));
// The asterisk belongs to the label: without a `name` there is nothing to draw it after.
const showRequiredMark = computed<boolean>(() => !!name && isRequired.value);

// The library takes its element classes through `ui`. The old `*-class-name` props no longer
// exist, and passed as attrs they landed on the root instead of the menu and the calendar.
const uiClasses = computed<Partial<UIConfig>>(() => ({
  menu: "v-datepicker-menu",
  calendar: "v-datepicker-calendar",
  input: validation?.$error ? ["v-datepicker-input", "v-datepicker-input-error"] : "v-datepicker-input",
}));

// The library renders the input itself and forwards no aria attribute of ours to it (its
// `inputAttrs.required` sets the native attribute, which would also put the field under form
// validation), so `aria-required` is set on the element once it is rendered.
const syncAriaRequired = () => {
  const input = container.value?.querySelector("input.dp--input");
  if (!input) return;
  if (isRequired.value) input.setAttribute("aria-required", "true");
  else input.removeAttribute("aria-required");
};

// Slots with custom default implementations — do not pass-through
const excludedSlots = [
  "input-icon",
  "clear-icon",
  "arrow-left",
  "arrow-right",
  "arrow-up",
  "arrow-down",
  "clock-icon",
  "calendar-icon",
];

watch([isRequired, container], syncAriaRequired, { flush: "post", immediate: true });
</script>

<template>
  <div
    :class="size ? `v-datepicker--${size}` : ''"
    :style="{ '--v-datepicker-width': width }"
    class="v-datepicker-wrapper"
  >
    <!-- Same notched outline as VInput and VSelect: the library's own border is
         turned off and this fieldset draws it, so the three read as one family. -->
    <div
      ref="container"
      :class="{
        'v-datepicker-container--open': isOpen,
        'v-datepicker-container--filled': hasValue,
        'v-datepicker-container--labelled': !!name,
        'v-datepicker-container--error': validation?.$error,
        'v-datepicker-container--disabled': isDisabled,
      }"
      class="v-datepicker-container"
    >
      <span
        v-if="name"
        class="v-datepicker-label"
      >
        {{ name }}<span
          v-if="showRequiredMark"
          aria-hidden="true"
          class="v-datepicker-required"
        >*</span>
      </span>

      <!-- Datepicker — library props via $attrs. The library renders the menu in place unless
           told to teleport, so an `overflow` ancestor (a modal body) clipped it: the menu goes
           to <body>, and a consumer's own `teleport` still wins, being bound after it.
           An inline calendar stays in place. -->
      <VueDatePicker
        v-model="model"
        :auto-apply="autoApply"
        :class="[
          'v-datepicker',
          {
            'v-datepicker-error': validation?.$error,
            'v-datepicker-no-clear': !clearable,
          },
        ]"
        :timezone="'UTC'"
        :ui="uiClasses"
        :week-start="0"
        :teleport="isInline ? undefined : 'body'"
        v-bind="$attrs"
        @closed="isOpen = false"
        @open="isOpen = true"
      >
        <!-- Input Icon -->
        <template
          v-if="slots['input-icon']"
          #input-icon
        >
          <slot name="input-icon" />
        </template>
        <template
          v-else
          #input-icon
        >
          <div class="v-datepicker-icon-wrapper">
            <VIcon
              :icon="icon"
              class="v-datepicker-icon"
            />
          </div>
        </template>

        <!-- Clear Icon -->
        <template
          v-if="!clearable"
          #clear-icon
        />
        <template
          v-else-if="clearable && slots['clear-icon']"
          #clear-icon="slotProps"
        >
          <slot
            name="clear-icon"
            v-bind="slotProps"
          />
        </template>
        <template
          v-else
          #clear-icon="{ clear }"
        >
          <button
            aria-label="Clear date"
            class="v-datepicker-clear-wrapper"
            type="button"
            @click.stop="clear"
          >
            <VIcon
              class="v-datepicker-clear-icon"
              icon="lucide:x"
            />
          </button>
        </template>

        <!-- Arrow Left -->
        <template
          v-if="slots['arrow-left']"
          #arrow-left
        >
          <slot name="arrow-left" />
        </template>
        <template
          v-else
          #arrow-left
        >
          <VIcon
            class="v-datepicker-arrow-icon"
            icon="lucide:chevron-left"
          />
        </template>

        <!-- Arrow Right -->
        <template
          v-if="slots['arrow-right']"
          #arrow-right
        >
          <slot name="arrow-right" />
        </template>
        <template
          v-else
          #arrow-right
        >
          <VIcon
            class="v-datepicker-arrow-icon"
            icon="lucide:chevron-right"
          />
        </template>

        <!-- Arrow Up -->
        <template
          v-if="slots['arrow-up']"
          #arrow-up
        >
          <slot name="arrow-up" />
        </template>
        <template
          v-else
          #arrow-up
        >
          <VIcon
            class="v-datepicker-arrow-icon"
            icon="lucide:chevron-up"
          />
        </template>

        <!-- Arrow Down -->
        <template
          v-if="slots['arrow-down']"
          #arrow-down
        >
          <slot name="arrow-down" />
        </template>
        <template
          v-else
          #arrow-down
        >
          <VIcon
            class="v-datepicker-arrow-icon"
            icon="lucide:chevron-down"
          />
        </template>

        <!-- Clock Icon -->
        <template
          v-if="slots['clock-icon']"
          #clock-icon
        >
          <slot name="clock-icon" />
        </template>
        <template
          v-else
          #clock-icon
        >
          <VIcon
            class="v-datepicker-clock-icon"
            icon="lucide:clock"
          />
        </template>

        <!-- Calendar Icon -->
        <template
          v-if="slots['calendar-icon']"
          #calendar-icon
        >
          <slot name="calendar-icon" />
        </template>
        <template
          v-else
          #calendar-icon
        >
          <VIcon
            :icon="icon"
            class="v-datepicker-calendar-icon"
          />
        </template>

        <!-- Pass-through any other slots from parent -->
        <template
          v-for="(_slotValue, slotName) in slots"
          :key="slotName"
          #[slotName]="slotProps"
        >
          <slot
            v-if="!excludedSlots.includes(slotName as string)"
            :name="slotName"
            v-bind="slotProps"
          />
        </template>
      </VueDatePicker>

      <fieldset
        aria-hidden="true"
        class="v-datepicker-fieldset"
      >
        <legend
          v-if="name"
          class="v-datepicker-legend"
        >
          <span>{{ name }}<span
            v-if="showRequiredMark"
            class="v-datepicker-required"
          >*</span></span>
        </legend>
      </fieldset>
    </div>

    <!-- Helper Text -->
    <p
      v-if="helperText && !validation?.$error"
      class="v-datepicker-helper-text"
    >
      {{ helperText }}
    </p>

    <!-- Error Message -->
    <transition
      mode="out-in"
      name="error-slide"
    >
      <p
        v-if="validation?.$error"
        class="form-error"
      >
        {{ validation?.$errors?.[0]?.$message }}
      </p>
    </transition>
  </div>
</template>

<!--
  The menu is teleported to <body>, outside this component's scoped subtree, so its styles and
  the --dp-* mapping it reads live in an unscoped sheet anchored on `.v-datepicker-menu`.
  teleported: intentional exception to the one-scoped-block rule.
-->
<style lang="scss">
@use "../../styles/components/inputs/vdatepicker-menu.scss";
</style>

<style lang="scss" scoped>
@use "../../styles/components/inputs/vdatepicker.scss";
</style>
