import { nextTick } from "vue";

import { mount } from "@vue/test-utils";
import { VueDatePicker } from "@vuepic/vue-datepicker";
import { describe, expect, it } from "vitest";

import VDatepicker from "../../../src/components/inputs/VDatepicker.vue";

const stubs = { Icon: true, VueDatePicker: true };

/**
 * VDatepicker wraps @vuepic/vue-datepicker. Its own contract is the chrome it
 * adds — label, helper text, error state, sizing, width — plus the handful of
 * library props it pins and the icon slots it fills in. The calendar itself is
 * the library's to test.
 */
function picker(props: Record<string, unknown> = {}, slots: Record<string, string> = {}) {
  return mount(VDatepicker, { props, slots, global: { stubs } });
}

const inner = (w: ReturnType<typeof picker>) => w.findComponent(VueDatePicker);

describe("VDatepicker", () => {
  describe("pinned library props", () => {
    it("forces UTC, so a date never shifts with the viewer's timezone", () => {
      expect(inner(picker()).props().timezone).toBe("UTC");
    });

    it("starts the week on Sunday", () => {
      expect(inner(picker()).props().weekStart).toBe(0);
    });

    it("auto-applies by default", () => {
      expect(inner(picker()).props().autoApply).toBe(true);
      expect(inner(picker({ autoApply: false })).props().autoApply).toBe(false);
    });

    it("names its calendar, menu and input through the library's `ui` prop", () => {
      // The `*-class-name` props are gone from the library; passed as attrs they fell on the root
      // and the SCSS for the menu and calendar never matched anything.
      const w = picker();
      expect(inner(w).props().ui).toEqual({
        menu: "v-datepicker-menu",
        calendar: "v-datepicker-calendar",
        input: "v-datepicker-input",
      });
      expect(inner(w).attributes("menu-class-name")).toBeUndefined();
    });

    it("teleports the menu to the body, so an overflow ancestor cannot clip it", () => {
      expect(inner(picker()).props().teleport).toBe("body");
    });

    it("lets a consumer's own teleport win", () => {
      expect(inner(picker({ teleport: "#overlays" })).props().teleport).toBe("#overlays");
      expect(inner(picker({ teleport: false })).props().teleport).toBe(false);
    });

    it("keeps an inline calendar in place", () => {
      expect(inner(picker({ inline: true })).props().teleport).toBeUndefined();
    });

    it("adds the error class to the input once the field is invalid", () => {
      const w = picker({ validation: { $error: true, $errors: [{ $message: "Required" }] } });
      expect(inner(w).props().ui?.input).toEqual(["v-datepicker-input", "v-datepicker-input-error"]);
    });
  });

  describe("model", () => {
    it("passes the value down", () => {
      const value = new Date("2026-01-15T00:00:00Z");
      expect(inner(picker({ modelValue: value })).props().modelValue).toEqual(value);
    });

    it("re-emits an update", async () => {
      const w = picker();
      const value = new Date("2026-02-01T00:00:00Z");
      inner(w).vm.$emit("update:modelValue", value);
      await w.vm.$nextTick();
      expect(w.emitted("update:modelValue")?.[0]).toEqual([value]);
    });
  });

  describe("label and helper text", () => {
    it("renders no label without a name", () => {
      expect(picker().find(".v-datepicker-label").exists()).toBe(false);
    });

    it("renders the label", () => {
      expect(picker({ name: "Delivery date" }).find(".v-datepicker-label").text())
        .toBe("Delivery date");
    });

    it("cuts a notch for the label only when there is one", () => {
      // An empty legend still takes its padding once raised, which left a gap
      // in the top border of every unlabelled picker holding a value.
      expect(picker({ modelValue: new Date() }).find(".v-datepicker-legend").exists()).toBe(false);
      expect(picker({ name: "Delivery date" }).find(".v-datepicker-legend").text())
        .toBe("Delivery date");
    });

    it("marks the container filled once a value is set", () => {
      const container = (w: ReturnType<typeof picker>) => w.find(".v-datepicker-container").classes();
      expect(container(picker())).not.toContain("v-datepicker-container--filled");
      expect(container(picker({ modelValue: new Date() }))).toContain("v-datepicker-container--filled");
      expect(container(picker({ modelValue: [null, null] }))).not.toContain("v-datepicker-container--filled");
    });

    it("renders helper text while there is no error", () => {
      expect(picker({ helperText: "Ships the next day" }).find(".v-datepicker-helper-text").text())
        .toBe("Ships the next day");
    });

    it("hides the helper text once the field is invalid", () => {
      const w = picker({
        helperText: "Ships the next day",
        validation: { $error: true, $errors: [{ $message: "Required" }] },
      });
      expect(w.find(".v-datepicker-helper-text").exists()).toBe(false);
    });
  });

  describe("validation", () => {
    it("shows the first message", () => {
      const w = picker({ validation: { $error: true, $errors: [{ $message: "Required" }] } });
      expect(w.find(".form-error").text()).toBe("Required");
    });

    it("marks the picker and its input", () => {
      const w = picker({ validation: { $error: true, $errors: [{ $message: "Required" }] } });
      const classes = inner(w).classes();
      expect(classes).toContain("v-datepicker-error");
    });

    it("stays clean while valid", () => {
      const w = picker({ validation: { $error: false, $errors: [] } });
      expect(w.find(".form-error").exists()).toBe(false);
      expect(inner(w).classes()).not.toContain("v-datepicker-error");
    });
  });

  describe("clearable", () => {
    it("is off by default, and says so through a class", () => {
      expect(inner(picker()).classes()).toContain("v-datepicker-no-clear");
    });

    it("drops that class when enabled", () => {
      expect(inner(picker({ clearable: true })).classes()).not.toContain("v-datepicker-no-clear");
    });
  });

  describe("size and width", () => {
    it.each(["sm", "md", "lg"] as const)("applies the %s size class", (size) => {
      expect(picker({ size }).classes()).toContain(`v-datepicker--${size}`);
    });

    it("carries no size modifier by default", () => {
      // Unset is the chrome's natural height, the same 30px the button and the
      // field stand at — not `md`, which is an explicit 32px override.
      const classes = picker().classes();
      expect(classes.some(c => /^v-datepicker--(sm|md|lg)$/.test(c))).toBe(false);
    });

    it("adds the modifier for an explicit size", () => {
      expect(picker({ size: "lg" }).classes()).toContain("v-datepicker--lg");
    });

    it("hands an explicit width to CSS as a variable", () => {
      const w = picker({ width: "240px" });
      expect(w.attributes("style")).toContain("--v-datepicker-width: 240px");
      expect(w.attributes("style")).not.toMatch(/(^|;)\s*width:/);
    });
  });

  it("does not spread stray attributes onto the wrapper", () => {
    const w = mount(VDatepicker, {
      attrs: { "data-testid": "delivery" },
      global: { stubs },
    });
    expect(w.attributes("data-testid")).toBeUndefined();
  });
});

describe("VDatepicker required", () => {
  const requiredRule = {
    $error: false,
    $errors: [],
    $dirty: false,
    $invalid: true,
    $pending: false,
    $touch: () => undefined,
    $reset: () => undefined,
    required: { $invalid: true },
  };

  it("draws an asterisk after the label, in the label and in the notch", () => {
    const w = picker({ name: "Start", required: true });
    expect(w.find(".v-datepicker-label").text()).toBe("Start*");
    expect(w.find(".v-datepicker-label .v-datepicker-required").attributes("aria-hidden"))
      .toBe("true");
    expect(w.find(".v-datepicker-legend .v-datepicker-required").exists()).toBe(true);
  });

  it("infers it from a required rule, and an explicit false wins", () => {
    expect(picker({ name: "Start", validation: requiredRule }).find(".v-datepicker-required")
      .exists()).toBe(true);
    expect(picker({ name: "Start", validation: requiredRule, required: false })
      .find(".v-datepicker-required").exists()).toBe(false);
  });

  // The real library renders the input, so these mount it unstubbed.
  const real = (props: Record<string, unknown>) =>
    mount(VDatepicker, { props, global: { stubs: { Icon: true } } });
  const dpInput = (w: ReturnType<typeof real>) => w.find("input.dp--input");

  it("puts aria-required on the library's input", async () => {
    const w = real({ name: "Start", required: true });
    await nextTick();
    expect(dpInput(w).attributes("aria-required")).toBe("true");
  });

  it("follows the prop when it changes", async () => {
    const w = real({ name: "Start", required: true });
    await nextTick();
    await w.setProps({ required: false });
    expect(dpInput(w).attributes("aria-required")).toBeUndefined();
  });

  it("announces nothing when not required", async () => {
    const w = real({ name: "Start" });
    await nextTick();
    expect(dpInput(w).attributes("aria-required")).toBeUndefined();
  });
});
