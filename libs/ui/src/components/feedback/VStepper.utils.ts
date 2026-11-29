import { type FunctionalComponent, h } from "vue";

let warned = false;

/** One dev warning per page load, not per instance or per update. */
export const warnUnknownCurrentOnce = (current: string): void => {
  if (!import.meta.env.DEV || warned) return;
  warned = true;
  console.warn(
    `[VStepper] current step "${current}" matches no step id; showing every step as upcoming.`,
  );
};

interface StepHitProps {
  active: boolean
  label: string
  onSelect?: () => void
}

/**
 * Wraps a step's mark and text in a button when `active`, and renders them untouched otherwise,
 * so display-only markup stays free of buttons.
 */
export const StepHit: FunctionalComponent<StepHitProps> = (props, { slots }) => props.active
  ? h(
    "button",
    {
      type: "button",
      class: "v-stepper__hit",
      "aria-label": props.label,
      onClick: () => props.onSelect?.(),
    },
    slots.default?.(),
  )
  : slots.default?.();

StepHit.props = ["active", "label", "onSelect"];
