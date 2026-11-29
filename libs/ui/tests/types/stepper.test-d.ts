import { describe, expectTypeOf, it } from "vitest";

import type {
  StepperEmits,
  StepperNavScope,
  StepperProps,
  StepperSlots,
  StepperStatus,
  StepperStep,
} from "../../src/components/feedback/VStepper.types";

/**
 * VStepper's public types (openspec: ui-stepper). Compile-time only: `@ts-expect-error` turns red
 * when a line stops being an error.
 */

describe("StepperStatus", () => {
  it("accepts the three states and rejects anything else", () => {
    expectTypeOf<StepperStatus>().toEqualTypeOf<"active" | "loading" | "error">();
    // @ts-expect-error — not a state
    const bad: StepperStatus = "done";
    expectTypeOf(bad).not.toBeAny();
  });
});

describe("StepperStep", () => {
  it("needs an id and a label; everything else is optional", () => {
    const step: StepperStep = { id: "a", label: "A" };
    const full: StepperStep = {
      id: "b",
      label: "B",
      description: "Two",
      optional: true,
      valid: false,
      invalidText: "Pick one",
    };
    // @ts-expect-error — label is required
    const noLabel: StepperStep = { id: "a" };
    expectTypeOf(step).toEqualTypeOf(full);
    expectTypeOf(noLabel).not.toBeAny();
  });
});

describe("StepperProps", () => {
  it("needs only steps; current is optional because v-model can stand in for it", () => {
    const display: StepperProps = { steps: [{ id: "a", label: "A" }], current: "a" };
    const navigation: StepperProps = { steps: [{ id: "a", label: "A" }] };
    // @ts-expect-error — steps are required
    const noSteps: StepperProps = { current: "a" };
    expectTypeOf(display).toEqualTypeOf(navigation);
    expectTypeOf(noSteps).not.toBeAny();
  });

  it("takes a readonly step list", () => {
    const steps: ReadonlyArray<StepperStep> = [{ id: "a", label: "A" }];
    const props: StepperProps = { steps };
    expectTypeOf(props.steps).toEqualTypeOf<ReadonlyArray<StepperStep>>();
  });

  it("restricts size and status to their unions", () => {
    expectTypeOf<NonNullable<StepperProps["size"]>>().toEqualTypeOf<"default" | "inline">();
    expectTypeOf<NonNullable<StepperProps["status"]>>().toEqualTypeOf<StepperStatus>();
    // @ts-expect-error — not a size
    const wide: StepperProps = { steps: [], size: "wide" };
    expectTypeOf(wide).not.toBeAny();
  });

  it("hands beforeNext the step and accepts a sync or async guard", () => {
    expectTypeOf<NonNullable<StepperProps["beforeNext"]>>()
      .parameter(0).toEqualTypeOf<StepperStep>();
    const sync: StepperProps = { steps: [], beforeNext: () => {} };
    const async: StepperProps = { steps: [], beforeNext: async () => {} };
    // @ts-expect-error — the guard returns nothing to read
    const value: StepperProps = { steps: [], beforeNext: () => 42 };
    expectTypeOf(sync).toEqualTypeOf(async);
    expectTypeOf(value).not.toBeAny();
  });

  it("does not declare modelValue: v-model is defineModel", () => {
    // @ts-expect-error — modelValue is not a plain prop
    const withModel: StepperProps = { steps: [], modelValue: "a" };
    expectTypeOf(withModel).not.toBeAny();
  });
});

describe("StepperEmits", () => {
  it("finishes with no payload and skips with the step", () => {
    expectTypeOf<StepperEmits["finish"]>().toEqualTypeOf<[]>();
    expectTypeOf<StepperEmits["skip"]>().toEqualTypeOf<[step: StepperStep]>();
  });

  it("has no event besides finish and skip; update:modelValue comes from v-model", () => {
    expectTypeOf<keyof StepperEmits>().toEqualTypeOf<"finish" | "skip">();
  });
});

describe("StepperNavScope", () => {
  it("carries the slot's own action and the position", () => {
    expectTypeOf<StepperNavScope["go"]>().toEqualTypeOf<() => void>();
    expectTypeOf<StepperNavScope["step"]>().toEqualTypeOf<StepperStep>();
    expectTypeOf<StepperNavScope>().toHaveProperty("index").toEqualTypeOf<number>();
    expectTypeOf<StepperNavScope>().toHaveProperty("total").toEqualTypeOf<number>();
    expectTypeOf<StepperNavScope>().toHaveProperty("loading").toEqualTypeOf<boolean>();
    expectTypeOf<StepperNavScope>().toHaveProperty("disabled").toEqualTypeOf<boolean>();
  });

  it("is the scope of every navigation slot, and actions takes none", () => {
    expectTypeOf<NonNullable<StepperSlots["next"]>>().parameter(0).toEqualTypeOf<StepperNavScope>();
    expectTypeOf<NonNullable<StepperSlots["back"]>>().parameter(0).toEqualTypeOf<StepperNavScope>();
    expectTypeOf<NonNullable<StepperSlots["skip"]>>().parameter(0).toEqualTypeOf<StepperNavScope>();
    expectTypeOf<NonNullable<StepperSlots["meta"]>>().parameter(0).toEqualTypeOf<StepperNavScope>();
    expectTypeOf<NonNullable<StepperSlots["navigation"]>>()
      .parameter(0).toEqualTypeOf<StepperNavScope>();
    expectTypeOf<NonNullable<StepperSlots["actions"]>>().parameters.toEqualTypeOf<[]>();
  });
});
