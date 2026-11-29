<script lang="ts" setup>
import { computed, ref } from "vue";

import { VButton, VStepper, type StepperStep } from "@muzakit/ui";

const DISPLAY_STEPS: StepperStep[] = [
  { id: "collect", label: "Collect", description: "Gather the inputs" },
  { id: "verify", label: "Verify", description: "Check them" },
  { id: "publish", label: "Publish" },
];

const step = ref("brand");
const channel = ref<string | null>(null);
const finished = ref(false);
const failNext = ref(true);

const navSteps = computed<StepperStep[]>(() => [
  { id: "brand", label: "Brand", description: "Pick the brand" },
  {
    id: "channel",
    label: "Channel",
    valid: channel.value !== null,
    invalidText: "Pick a channel",
  },
  { id: "assets", label: "Assets", optional: true },
  { id: "review", label: "Review" },
]);

// The first Next on Review fails once, to show the guard's error state.
const save = async (current: StepperStep) => {
  await new Promise(resolve => setTimeout(resolve, 800));
  if (current.id === "review" && failNext.value) {
    failNext.value = false;
    throw new Error("Code already exists");
  }
};

const restart = () => {
  step.value = "brand";
  channel.value = null;
  finished.value = false;
  failNext.value = true;
};
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-3">
      <p class="text-xs text-foreground-muted">
        Display only: no v-model, steps are not interactive.
      </p>
      <VStepper
        :steps="DISPLAY_STEPS"
        current="verify"
      >
        <template #actions>
          <VButton
            text="Save draft"
            variant="neutral"
          />
        </template>
      </VStepper>
      <VStepper
        :steps="DISPLAY_STEPS"
        current="verify"
        status="error"
        status-text="Upload failed"
      />
      <VStepper
        :steps="DISPLAY_STEPS"
        complete
      />
      <div class="w-full max-w-80">
        <VStepper
          :steps="DISPLAY_STEPS"
          current="verify"
          status="loading"
        />
      </div>
      <VStepper
        :steps="DISPLAY_STEPS"
        current="verify"
        size="inline"
      />
    </div>

    <div class="flex flex-col gap-3">
      <p class="text-xs text-foreground-muted">
        Navigation: v-model bound. Current step: {{ step }}{{ finished ? " — finished" : "" }}
      </p>
      <VStepper
        v-model="step"
        :before-next="save"
        :steps="navSteps"
        @finish="finished = true"
      />
      <div
        v-if="step === 'channel'"
        class="flex gap-2"
      >
        <VButton
          v-for="option in ['Amazon', 'Walmart', 'TikTok Shop']"
          :key="option"
          :text="option"
          :variant="channel === option ? 'primary' : 'neutral'"
          @click="channel = option"
        />
      </div>
      <div>
        <VButton
          text="Restart"
          variant="neutral"
          @click="restart"
        />
      </div>
    </div>
  </div>
</template>
