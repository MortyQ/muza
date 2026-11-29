import { h } from "vue";

import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { StepHit } from "../../../src/components/feedback/VStepper.utils";

describe("warnUnknownCurrentOnce", () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    // The module keeps a module-level flag, so each case needs a fresh copy.
    vi.resetModules();
    warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    warn.mockRestore();
  });

  const load = async () =>
    (await import("../../../src/components/feedback/VStepper.utils")).warnUnknownCurrentOnce;

  it("warns with the unknown id the first time", async () => {
    const warnOnce = await load();
    warnOnce("ghost");

    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0]?.[0])).toContain("ghost");
  });

  it("stays silent on every later call, whatever the id", async () => {
    const warnOnce = await load();
    warnOnce("a");
    warnOnce("a");
    warnOnce("b");

    expect(warn).toHaveBeenCalledTimes(1);
  });
});

describe("StepHit", () => {
  const hit = (active: boolean, onSelect = vi.fn()) => mount({
    render: () => h(
      "div",
      h(StepHit, { active, label: "Go to step 1: A", onSelect }, () => h("span", { class: "c" })),
    ),
  });

  it("renders its content untouched when inactive", () => {
    const wrapper = hit(false);

    expect(wrapper.find("button").exists()).toBe(false);
    expect(wrapper.find("div > .c").exists()).toBe(true);
  });

  it("wraps its content in a named button that selects when active", async () => {
    const onSelect = vi.fn();
    const wrapper = hit(true, onSelect);
    const button = wrapper.find("button.v-stepper__hit");

    expect(button.attributes("type")).toBe("button");
    expect(button.attributes("aria-label")).toBe("Go to step 1: A");
    expect(button.find(".c").exists()).toBe(true);

    await button.trigger("click");
    expect(onSelect).toHaveBeenCalledTimes(1);
  });
});
