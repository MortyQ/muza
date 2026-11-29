<script lang="ts" setup>
import { computed, ref, useId, watch } from "vue";

import VButton from "../base/VButton.vue";
import VIcon from "../base/VIcon.vue";

import type {
  StepperEmits,
  StepperNavScope,
  StepperProps,
  StepperSlots,
  StepperStatus,
  StepperStep,
} from "./VStepper.types";
import { StepHit, warnUnknownCurrentOnce } from "./VStepper.utils";

/**
 * Shows where the user is in an ordered process. The layout follows the width of the stepper's
 * own box (container query), not the window: full, labels only, or compact.
 *
 * Display-only by default: steps are not interactive. Bind `v-model` and the stepper owns
 * navigation too: Back, Skip and Next in the line, done steps clickable.
 *
 * @example
 * ```vue
 * <VStepper :steps current="verify">
 *   <template #actions><VButton>Finish</VButton></template>
 * </VStepper>
 *
 * <VStepper v-model="step" :steps :before-next="save" sticky @finish="done" />
 * ```
 */

type StepState = "done" | "current" | "upcoming";

interface StepView {
  step: StepperStep
  number: number
  state: StepState
  tag: string
}

const {
  steps,
  current = undefined,
  status = "active",
  statusText = undefined,
  label = "Progress",
  beforeNext = undefined,
  sticky = false,
  nextLabel = "Continue",
  finishLabel = "Finish",
  skipLabel = "Skip",
  backLabel = "Back",
  size = "default",
  complete = false,
} = defineProps<StepperProps>();

const emit = defineEmits<StepperEmits>();

defineSlots<StepperSlots>();

const hintId = useId();

// Unbound, the model stays `undefined`: every write to it comes from a control that renders only
// in navigation mode. So "bound" is exactly `model !== undefined`.
const model = defineModel<string>();
const busy = ref(false);
// Keyed by step id, so an error never shows on a step it was not raised on.
const failure = ref<{ stepId: string, message: string } | null>(null);

const isNav = computed<boolean>(() => model.value !== undefined);

const activeId = computed<string>(() => (isNav.value ? model.value : current) ?? "");

// A complete flow sits past its last step, so every step reads as done and none as current.
const currentIndex = computed<number>(() => {
  if (complete) return steps.length;
  return steps.findIndex(step => step.id === activeId.value);
});

const currentStep = computed<StepperStep | null>(() => steps[currentIndex.value] ?? null);
const nextStep = computed<StepperStep | null>(() => steps[currentIndex.value + 1] ?? null);

const errorMessage = computed<string | null>(() =>
  failure.value && failure.value.stepId === activeId.value ? failure.value.message : null,
);

const effectiveStatus = computed<StepperStatus>(() => {
  if (busy.value) return "loading";
  return errorMessage.value !== null ? "error" : status;
});

const currentTag = computed<string>(() => {
  if (effectiveStatus.value === "loading") return "In progress";
  if (effectiveStatus.value === "error") {
    return errorMessage.value ?? statusText ?? "Needs attention";
  }
  return "Now";
});

const items = computed<StepView[]>(() => steps.map((step, index) => {
  const number = index + 1;
  const state: StepState = index < currentIndex.value
    ? "done"
    : index === currentIndex.value ? "current" : "upcoming";
  const tag = state === "done"
    ? "Done"
    : state === "current"
      ? currentTag.value
      : isNav.value && step.optional ? "Optional" : "";

  return { step, number, state, tag };
}));

const compactCount = computed<string>(() => (complete
  ? `All ${steps.length} steps done`
  : `Step ${Math.max(currentIndex.value, 0) + 1} of ${steps.length}`));

const compactSub = computed<string>(() => [
  currentStep.value?.description,
  nextStep.value ? `Next: ${nextStep.value.label}` : null,
].filter(Boolean).join(" · "));

const metaText = computed<string>(() => {
  const optional = currentStep.value?.optional ? " · optional" : "";
  return `Step ${currentIndex.value + 1} of ${steps.length}${optional}`;
});

const isFirst = computed<boolean>(() => currentIndex.value <= 0);
const isLast = computed<boolean>(() => currentIndex.value === steps.length - 1);
const nextDisabled = computed<boolean>(() => busy.value || currentStep.value?.valid === false);
const hintText = computed<string | null>(() =>
  currentStep.value?.valid === false ? currentStep.value.invalidText ?? null : null,
);

const isInline = computed<boolean>(() => size === "inline");

// Inline only: the error text that follows the current label.
const inlineStatusText = computed<string>(() => (status === "error" ? (statusText ?? "") : ""));

const isCurrentVisual = (item: StepView, kind: StepperStatus): boolean =>
  item.state === "current" && effectiveStatus.value === kind;

const stepTag = (item: StepView): string =>
  item.tag ? `Step ${item.number} · ${item.tag}` : `Step ${item.number}`;

const segmentState = (index: number): StepState =>
  index < currentIndex.value ? "done" : index === currentIndex.value ? "current" : "upcoming";

// Every move goes through here, so an error is cleared as soon as the step changes.
const moveTo = (id: string) => {
  failure.value = null;
  model.value = id;
};

const goBack = () => {
  const previous = steps[currentIndex.value - 1];
  if (!previous || busy.value) return;
  moveTo(previous.id);
};

// Callers return early without a current step, so "no next step" means the last one.
const advance = () => {
  const next = nextStep.value;
  if (next) moveTo(next.id);
  else emit("finish");
};

const goNext = async () => {
  const step = currentStep.value;
  if (!step || nextDisabled.value) return;

  if (beforeNext) {
    busy.value = true;
    failure.value = null;
    try {
      await beforeNext(step);
    }
    catch (error) {
      const message = error instanceof Error
        ? error.message
        : typeof error === "string" ? error : "";
      failure.value = { stepId: step.id, message: message || "Something went wrong" };
      return;
    }
    finally {
      busy.value = false;
    }
  }

  advance();
};

const goSkip = () => {
  const step = currentStep.value;
  if (!step || busy.value) return;
  emit("skip", step);
  advance();
};

const isClickable = (item: StepView): boolean =>
  isNav.value && item.state === "done" && !busy.value;

const scope = (go: () => void, disabled: boolean, loading = false): StepperNavScope | null => {
  const step = currentStep.value;
  if (!step) return null;
  return {
    go,
    loading,
    disabled,
    isFirst: isFirst.value,
    isLast: isLast.value,
    step,
    index: currentIndex.value + 1,
    total: steps.length,
  };
};

const metaScope = computed<StepperNavScope | null>(() =>
  scope(goNext, nextDisabled.value, busy.value),
);
const backScope = computed<StepperNavScope | null>(() => scope(goBack, busy.value));
const skipScope = computed<StepperNavScope | null>(() => scope(goSkip, busy.value));
const nextScope = computed<StepperNavScope | null>(() =>
  scope(goNext, nextDisabled.value, busy.value),
);

// Side effect only (a dev warning), so a watcher is the right tool.
watch(currentIndex, (index) => {
  if (index === -1) warnUnknownCurrentOnce(activeId.value);
}, { immediate: true });
</script>

<template>
  <div
    :class="{
      'v-stepper--nav': isNav,
      'v-stepper--sticky': sticky,
      'v-stepper--inline': isInline,
    }"
    class="v-stepper"
  >
    <div class="v-stepper__flow">
      <template v-if="isNav && backScope && !isFirst">
        <slot
          name="back"
          v-bind="backScope"
        >
          <VButton
            :aria-label="backLabel"
            :disabled="backScope.disabled"
            icon="lucide:chevron-left"
            variant="neutral"
            @click="backScope.go"
          />
        </slot>
      </template>

      <ol
        :aria-label="label"
        class="v-stepper__steps"
      >
        <li
          v-for="item in items"
          :key="item.step.id"
          :aria-current="item.state === 'current' ? 'step' : undefined"
          :class="[
            `v-stepper__step--${item.state}`,
            { 'v-stepper__step--error': isCurrentVisual(item, 'error') },
          ]"
          class="v-stepper__step"
        >
          <StepHit
            :active="isClickable(item)"
            :label="`Go to step ${item.number}: ${item.step.label}`"
            @select="moveTo(item.step.id)"
          >
            <span class="v-stepper__dot">
              <VIcon
                v-if="item.state === 'done'"
                :size="14"
                aria-hidden="true"
                icon="lucide:check"
              />
              <VIcon
                v-else-if="isCurrentVisual(item, 'loading')"
                :size="14"
                aria-hidden="true"
                icon="lucide:loader-circle"
                loading
              />
              <template v-else-if="isCurrentVisual(item, 'error')">!</template>
              <template v-else>{{ item.number }}</template>
            </span>

            <span class="v-stepper__text">
              <span
                v-if="!isInline"
                class="v-stepper__tag"
              >{{ stepTag(item) }}</span>
              <span class="v-stepper__label">
                {{ item.step.label }}
                <span
                  v-if="isInline && inlineStatusText && item.state === 'current'"
                  class="v-stepper__inline-status"
                >{{ inlineStatusText }}</span>
              </span>
              <span
                v-if="!isInline && item.step.description"
                class="v-stepper__description"
              >{{ item.step.description }}</span>
            </span>
          </StepHit>
        </li>
      </ol>

      <div
        v-if="!isInline"
        aria-hidden="true"
        class="v-stepper__compact"
      >
        <div class="v-stepper__compact-head">
          <span class="v-stepper__compact-count">{{ compactCount }}</span>
          <span
            v-if="currentStep"
            class="v-stepper__compact-label"
          >{{ currentStep.label }}</span>
        </div>
        <div
          :style="{ '--v-stepper-segments': steps.length }"
          class="v-stepper__compact-bar"
        >
          <span
            v-for="(step, index) in steps"
            :key="step.id"
            :class="`v-stepper__segment--${segmentState(index)}`"
            class="v-stepper__segment"
          />
        </div>
        <div
          v-if="compactSub"
          class="v-stepper__compact-sub"
        >
          {{ compactSub }}
        </div>
      </div>

      <template v-if="isNav">
        <div
          v-if="metaScope && nextScope && skipScope"
          class="v-stepper__nav"
        >
          <slot
            name="navigation"
            v-bind="nextScope"
          >
            <span class="v-stepper__meta">
              <slot
                name="meta"
                v-bind="metaScope"
              >{{ metaText }}</slot>
            </span>

            <span
              aria-live="polite"
              class="v-stepper__message"
            >
              <template v-if="errorMessage">
                <VIcon
                  :size="14"
                  aria-hidden="true"
                  class="v-stepper__message-icon"
                  icon="lucide:circle-alert"
                />
                {{ errorMessage }}
              </template>
            </span>

            <span
              v-if="hintText"
              :id="hintId"
              class="v-stepper__hint"
            >{{ hintText }}</span>

            <slot
              v-if="skipScope.step.optional"
              name="skip"
              v-bind="skipScope"
            >
              <VButton
                :disabled="skipScope.disabled"
                variant="neutral"
                @click="skipScope.go"
              >
                {{ skipLabel }}
              </VButton>
            </slot>

            <slot
              name="next"
              v-bind="nextScope"
            >
              <VButton
                :aria-describedby="hintText ? hintId : undefined"
                :disabled="nextScope.disabled && !nextScope.loading"
                :loading="nextScope.loading"
                variant="primary"
                @click="nextScope.go"
              >
                {{ nextScope.isLast ? finishLabel : nextLabel }}
              </VButton>
            </slot>
          </slot>
        </div>
      </template>

      <div
        v-else-if="$slots.actions && !isInline"
        class="v-stepper__actions"
      >
        <slot name="actions" />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use "../../styles/components/feedback/vstepper.scss";
</style>
