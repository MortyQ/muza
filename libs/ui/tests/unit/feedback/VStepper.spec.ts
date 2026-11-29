import { h } from "vue";

import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import VIcon from "../../../src/components/base/VIcon.vue";
import type { StepperNavScope } from "../../../src/components/feedback/VStepper.types";
import VStepper from "../../../src/components/feedback/VStepper.vue";

// The width-driven layout (full / labels / compact) is a CSS container query; jsdom has no layout,
// so which layout shows at which width is not covered here. Both blocks are always in the DOM.

const STEPS = [
  { id: "collect", label: "Collect", description: "Gather inputs" },
  { id: "verify", label: "Verify", description: "Check them" },
  { id: "finish", label: "Finish" },
];

const stepper = (props: Record<string, unknown> = {}, slots: Record<string, string> = {}) =>
  mount(VStepper, { props: { steps: STEPS, current: "verify", ...props }, slots });

type Wrapper = ReturnType<typeof stepper>;

const items = (w: Wrapper) => w.findAll("li");
const tags = (w: Wrapper) => w.findAll(".v-stepper__tag").map(t => t.text());
const at = <T>(list: T[], index: number): T => {
  const value = list[index];
  if (value === undefined) throw new Error(`no item at ${index}`);
  return value;
};

describe("VStepper", () => {
  describe("step states", () => {
    it("marks earlier steps done, the current step current and later steps upcoming", () => {
      expect(tags(stepper())).toEqual(["Step 1 · Done", "Step 2 · Now", "Step 3"]);
    });

    it("has no done step when the first step is current", () => {
      expect(tags(stepper({ current: "collect" }))).toEqual(["Step 1 · Now", "Step 2", "Step 3"]);
    });

    it("marks every step done and none current when complete", () => {
      const w = stepper({ complete: true });
      expect(tags(w)).toEqual(["Step 1 · Done", "Step 2 · Done", "Step 3 · Done"]);
      expect(w.find("[aria-current]").exists()).toBe(false);
      expect(w.text()).toContain("All 3 steps done");
    });

    it("renders each label and only the descriptions that exist", () => {
      const w = stepper();
      expect(w.findAll(".v-stepper__label").map(l => l.text()))
        .toEqual(["Collect", "Verify", "Finish"]);
      expect(w.findAll(".v-stepper__description").map(d => d.text()))
        .toEqual(["Gather inputs", "Check them"]);
    });
  });

  describe("status", () => {
    it("shows a spinner in the current mark while loading and keeps the other steps' state", () => {
      const w = stepper({ status: "loading" });
      expect(tags(w)).toEqual(["Step 1 · Done", "Step 2 · In progress", "Step 3"]);
      expect(at(items(w), 1).findComponent(VIcon).props("loading")).toBe(true);
      expect(at(items(w), 0).findComponent(VIcon).props("icon")).toBe("lucide:check");
      expect(at(items(w), 2).findComponent(VIcon).exists()).toBe(false);
    });

    it("shows the status text on the current step in error", () => {
      const w = stepper({ status: "error", statusText: "Upload failed" });
      expect(tags(w)[1]).toBe("Step 2 · Upload failed");
      expect(at(items(w), 1).find(".v-stepper__dot").text()).toBe("!");
      expect(at(items(w), 1).classes()).toContain("v-stepper__step--error");
    });

    it("falls back to 'Needs attention' when error has no status text", () => {
      expect(tags(stepper({ status: "error" }))[1]).toBe("Step 2 · Needs attention");
    });

    it("ignores the status text unless the status is error", () => {
      expect(tags(stepper({ statusText: "Upload failed" }))[1]).toBe("Step 2 · Now");
    });
  });

  describe("accessibility", () => {
    it("sets aria-current=step on the current item only", () => {
      expect(items(stepper()).map(li => li.attributes("aria-current")))
        .toEqual([undefined, "step", undefined]);
    });

    it("names the list 'Progress' by default and takes a custom label", () => {
      expect(stepper().find("ol").attributes("aria-label")).toBe("Progress");
      expect(stepper({ label: "Checkout" }).find("ol").attributes("aria-label")).toBe("Checkout");
    });

    it("hides the compact block from assistive tech", () => {
      expect(stepper().find(".v-stepper__compact").attributes("aria-hidden")).toBe("true");
    });

    it("has no focusable step without v-model", () => {
      const w = stepper();
      expect(w.find("button").exists()).toBe(false);
      expect(w.find("[tabindex]").exists()).toBe(false);
    });
  });

  describe("compact block", () => {
    it("shows the position, the current label, one segment per step and the next step", () => {
      const w = stepper();
      expect(w.find(".v-stepper__compact-count").text()).toBe("Step 2 of 3");
      expect(w.find(".v-stepper__compact-label").text()).toBe("Verify");
      expect(w.findAll(".v-stepper__segment")).toHaveLength(3);
      expect(w.find(".v-stepper__compact-sub").text()).toBe("Check them · Next: Finish");
    });

    it("hands the segment count to CSS as a custom property", () => {
      expect(stepper().find(".v-stepper__compact-bar").attributes("style"))
        .toContain("--v-stepper-segments: 3");
    });

    it("shows no 'Next' line on the last step", () => {
      const w = stepper({ current: "finish" });
      expect(w.find(".v-stepper__compact-sub").exists()).toBe(false);
    });
  });

  describe("actions slot", () => {
    it("renders the actions only when provided", () => {
      expect(stepper().find(".v-stepper__actions").exists()).toBe(false);

      const w = stepper({}, { actions: "<button class='done'>Done</button>" });
      expect(w.find(".v-stepper__actions .done").text()).toBe("Done");
    });
  });

  describe("inline size", () => {
    it("renders one row of marks and labels without tags, descriptions or actions", () => {
      const w = stepper({ size: "inline" }, { actions: "<button class='done'>Done</button>" });
      expect(w.classes()).toContain("v-stepper--inline");
      expect(w.find(".v-stepper__tag").exists()).toBe(false);
      expect(w.find(".v-stepper__description").exists()).toBe(false);
      expect(w.find(".v-stepper__compact").exists()).toBe(false);
      expect(w.find(".v-stepper__actions").exists()).toBe(false);
    });

    it("puts the error text after the current label", () => {
      const w = stepper({ size: "inline", status: "error", statusText: "Upload failed" });
      expect(at(items(w), 1).find(".v-stepper__inline-status").text()).toBe("Upload failed");
    });
  });

  describe("sticky", () => {
    it("adds the sticky modifier only when asked", () => {
      expect(stepper().classes()).not.toContain("v-stepper--sticky");
      expect(stepper({ sticky: true }).classes()).toContain("v-stepper--sticky");
    });
  });

  describe("unknown current", () => {
    let warn: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
      vi.resetModules();
      warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    });

    afterEach(() => {
      warn.mockRestore();
    });

    it("shows every step upcoming and warns once across instances", async () => {
      // A fresh module copy, so the warn-once flag is not already spent by another case.
      const { default: Fresh } = await import("../../../src/components/feedback/VStepper.vue");
      const mountFresh = () => mount(Fresh, { props: { steps: STEPS, current: "ghost" } });

      const first = mountFresh();
      mountFresh();

      expect(first.findAll("li").map(li => li.attributes("aria-current")))
        .toEqual([undefined, undefined, undefined]);
      expect(first.findAll(".v-stepper__tag").map(t => t.text()))
        .toEqual(["Step 1", "Step 2", "Step 3"]);
      expect(first.find(".v-stepper__compact-count").text()).toBe("Step 1 of 3");
      expect(warn).toHaveBeenCalledTimes(1);
    });
  });
});

describe("VStepper navigation", () => {
  const NAV_STEPS = [
    { id: "a", label: "A" },
    { id: "b", label: "B", optional: true },
    { id: "c", label: "C" },
  ];
  const [stepA, stepB, stepC] = NAV_STEPS as [
    typeof NAV_STEPS[number], typeof NAV_STEPS[number], typeof NAV_STEPS[number],
  ];

  const nav = (props: Record<string, unknown> = {}) =>
    mount(VStepper, { props: { steps: NAV_STEPS, modelValue: "a", ...props } });

  // A parent that owns the model, so the stepper re-renders on every move like it would in an app.
  const bound = (props: Record<string, unknown> = {}) => {
    const wrapper = mount(VStepper, {
      props: {
        steps: NAV_STEPS,
        modelValue: "a",
        "onUpdate:modelValue": (id: string) => wrapper.setProps({ modelValue: id }),
        ...props,
      },
    });
    return wrapper;
  };

  const flush = () => new Promise(resolve => setTimeout(resolve));
  const next = (w: Wrapper) => w.find(".v-stepper__nav button:last-of-type");

  it("renders no navigation buttons without v-model", () => {
    const w = stepper();
    expect(w.find("button").exists()).toBe(false);
    expect(w.find(".v-stepper__nav").exists()).toBe(false);
  });

  it("lets v-model win over current", () => {
    const w = nav({ modelValue: "b", current: "c" });
    expect(items(w).map(li => li.attributes("aria-current"))).toEqual([undefined, "step", undefined]);
  });

  it("shows Next as Continue on the first step, with no Back and no Skip", () => {
    const w = nav();
    expect(w.find("[aria-label=\"Back\"]").exists()).toBe(false);
    expect(w.findAll(".v-stepper__nav button")).toHaveLength(1);
    expect(next(w).text()).toBe("Continue");
  });

  it("reads Finish on the last step and shows Back", () => {
    const w = nav({ modelValue: "c" });
    expect(next(w).text()).toBe("Finish");
    expect(w.find("[aria-label=\"Back\"]").exists()).toBe(true);
  });

  it("takes custom labels", () => {
    const w = nav({ modelValue: "b", nextLabel: "Onward", skipLabel: "Later", backLabel: "Prev" });
    expect(next(w).text()).toBe("Onward");
    expect(w.find("[aria-label=\"Prev\"]").exists()).toBe(true);
    expect(w.findAll(".v-stepper__nav button").map(b => b.text())).toContain("Later");
  });

  it("puts the step position, and an optional note, in the meta label", () => {
    expect(nav().find(".v-stepper__meta").text()).toBe("Step 1 of 3");
    expect(nav({ modelValue: "b" }).find(".v-stepper__meta").text()).toBe("Step 2 of 3 · optional");
  });

  it("tags upcoming optional steps", () => {
    expect(tags(nav())).toEqual(["Step 1 · Now", "Step 2 · Optional", "Step 3"]);
  });

  it("moves to the next step after beforeNext resolves", async () => {
    const beforeNext = vi.fn().mockResolvedValue(undefined);
    const w = nav({ beforeNext });
    await next(w).trigger("click");
    await flush();
    expect(beforeNext).toHaveBeenCalledWith(stepA);
    expect(w.emitted("update:modelValue")).toEqual([["b"]]);
  });

  it("keeps the step and shows the message when beforeNext rejects", async () => {
    const w = nav({ beforeNext: () => Promise.reject(new Error("Code already exists")) });
    await next(w).trigger("click");
    await flush();
    expect(w.emitted("update:modelValue")).toBeUndefined();
    expect(tags(w)[0]).toBe("Step 1 · Code already exists");
    expect(w.find(".v-stepper__message").text()).toBe("Code already exists");
    expect(w.find(".v-stepper__message").attributes("aria-live")).toBe("polite");
  });

  it("shows loading on Next and on the current mark while beforeNext runs", async () => {
    const w = nav({ beforeNext: () => new Promise<void>(() => {}) });
    await next(w).trigger("click");
    expect(next(w).attributes("aria-busy")).toBe("true");
    expect(tags(w)[0]).toBe("Step 1 · In progress");
    expect(at(items(w), 0).findComponent(VIcon).props("loading")).toBe(true);
  });

  it("emits finish on the last step and skip on an optional step", async () => {
    const last = nav({ modelValue: "c" });
    await next(last).trigger("click");
    await flush();
    expect(last.emitted("finish")).toHaveLength(1);

    const optional = nav({ modelValue: "b" });
    const skip = optional.findAll(".v-stepper__nav button").find(b => b.text() === "Skip");
    await skip?.trigger("click");
    expect(optional.emitted("skip")).toEqual([[stepB]]);
    expect(optional.emitted("update:modelValue")).toEqual([["c"]]);
  });

  it("skips without running beforeNext", async () => {
    const beforeNext = vi.fn();
    const w = nav({ modelValue: "b", beforeNext });
    const skip = w.findAll(".v-stepper__nav button").find(b => b.text() === "Skip");
    await skip?.trigger("click");
    expect(beforeNext).not.toHaveBeenCalled();
  });

  it("disables Next and shows the invalid text when the step is not valid", () => {
    const w = nav({ steps: [{ id: "a", label: "A", valid: false, invalidText: "Fill it in" }, stepB] });
    expect(next(w).attributes("disabled")).toBeDefined();
    expect(w.find(".v-stepper__hint").text()).toBe("Fill it in");
  });

  it("points Next's aria-describedby at the hint", () => {
    const w = nav({ steps: [{ id: "a", label: "A", valid: false, invalidText: "Fill it in" }, stepB] });
    const hint = w.find(".v-stepper__hint");
    expect(hint.attributes("id")).toBeTruthy();
    expect(next(w).attributes("aria-describedby")).toBe(hint.attributes("id"));
  });

  it("has no aria-describedby on Next while the step is valid", () => {
    expect(next(nav()).attributes("aria-describedby")).toBeUndefined();
  });

  it("makes done steps clickable and upcoming ones not", async () => {
    const w = nav({ modelValue: "c" });
    const hits = w.findAll(".v-stepper__hit");
    expect(hits).toHaveLength(2);
    expect(at(hits, 0).attributes("aria-label")).toBe("Go to step 1: A");
    await at(hits, 0).trigger("click");
    expect(w.emitted("update:modelValue")).toEqual([["a"]]);
  });

  it("goes back to the previous step", async () => {
    const w = nav({ modelValue: "b" });
    await w.find("[aria-label=\"Back\"]").trigger("click");
    expect(w.emitted("update:modelValue")).toEqual([["a"]]);
  });

  it("shows a string rejection as is and falls back for anything else", async () => {
    const asString = nav({ beforeNext: () => Promise.reject("Code taken") });
    await next(asString).trigger("click");
    await flush();
    expect(asString.find(".v-stepper__message").text()).toBe("Code taken");

    const asObject = nav({ beforeNext: () => Promise.reject(42) });
    await next(asObject).trigger("click");
    await flush();
    expect(asObject.find(".v-stepper__message").text()).toBe("Something went wrong");
  });

  it("clears the error when the step changes, and does not bring it back", async () => {
    let fail = true;
    const w = bound({
      modelValue: "b",
      beforeNext: () => (fail ? Promise.reject(new Error("Nope")) : Promise.resolve()),
    });
    await next(w).trigger("click");
    await flush();
    expect(w.find(".v-stepper__message").text()).toBe("Nope");

    await w.find("[aria-label=\"Back\"]").trigger("click");
    expect(w.find(".v-stepper__message").text()).toBe("");

    fail = false;
    await next(w).trigger("click");
    await flush();
    expect(tags(w)[1]).toBe("Step 2 · Now");
    expect(w.find(".v-stepper__message").text()).toBe("");
  });

  it("ignores Back, Skip and Next from custom slots while beforeNext runs", async () => {
    const beforeNext = vi.fn(() => new Promise<void>(() => {}));
    const button = (cls: string) => (scope: StepperNavScope) =>
      h("button", { class: cls, onClick: scope.go });
    const w = mount(VStepper, {
      props: { steps: NAV_STEPS, modelValue: "b", beforeNext },
      slots: { back: button("t-back"), skip: button("t-skip"), next: button("t-next") },
    });

    await w.find(".t-next").trigger("click");
    await w.find(".t-next").trigger("click");
    await w.find(".t-back").trigger("click");
    await w.find(".t-skip").trigger("click");

    expect(beforeNext).toHaveBeenCalledTimes(1);
    expect(w.emitted("update:modelValue")).toBeUndefined();
    expect(w.emitted("skip")).toBeUndefined();
    expect(w.findAll(".v-stepper__hit")).toHaveLength(0);
  });

  it("does not advance from a custom Next slot while the step is not valid", async () => {
    const beforeNext = vi.fn();
    const w = mount(VStepper, {
      props: { steps: [{ id: "a", label: "A", valid: false }, stepC], modelValue: "a", beforeNext },
      slots: { next: (scope: StepperNavScope) => h("button", { class: "t-next", onClick: scope.go }) },
    });
    await w.find(".t-next").trigger("click");
    expect(beforeNext).not.toHaveBeenCalled();
    expect(w.emitted("update:modelValue")).toBeUndefined();
    expect(w.find(".v-stepper__hint").exists()).toBe(false);
  });

  it("replaces only its own part from a slot, with a 1-based scope", () => {
    let seen: StepperNavScope | null = null;
    const w = mount(VStepper, {
      props: { steps: NAV_STEPS, modelValue: "b" },
      slots: {
        next: (scope: StepperNavScope) => {
          seen = scope;
          return h("button", { class: "t-next" }, "Go");
        },
      },
    });
    expect(w.find(".t-next").exists()).toBe(true);
    expect(w.find("[aria-label=\"Back\"]").exists()).toBe(true);
    expect(w.find(".v-stepper__meta").text()).toBe("Step 2 of 3 · optional");
    expect(seen).toMatchObject({ index: 2, total: 3, isFirst: false, isLast: false, step: stepB });
  });

  it("renders no navigation when neither v-model nor current matches a step", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const unknown = nav({ modelValue: "ghost" });
    expect(unknown.find(".v-stepper__nav").exists()).toBe(false);

    const unset = mount(VStepper, { props: { steps: NAV_STEPS } });
    expect(unset.findAll("li").map(li => li.attributes("aria-current")))
      .toEqual([undefined, undefined, undefined]);
    warn.mockRestore();
  });
});
