import { defineComponent, h, nextTick } from "vue";

import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-vue";

import VStepper from "../../../../src/components/feedback/VStepper.vue";
import { applyTheme } from "../../../setup/theme";

/**
 * The layout follows the stepper's own width through container queries, which jsdom cannot
 * evaluate. Each case renders the stepper in a host of a fixed width and reads what is on screen.
 */

const STEPS = [
  { id: "a", label: "Collect inputs", description: "Gather them" },
  { id: "b", label: "Verify", description: "Check them" },
  { id: "c", label: "Review" },
  { id: "d", label: "Publish" },
];

const frame = () => new Promise(resolve => requestAnimationFrame(() => resolve(null)));

async function inHost(width: number, props: Record<string, unknown>): Promise<HTMLElement> {
  await applyTheme("light");
  const Host = defineComponent({
    setup: () => () => h(
      "div",
      { style: { width: `${width}px` } },
      h(VStepper, { steps: STEPS, ...props }),
    ),
  });
  const screen = render(Host);
  await nextTick();
  await frame();
  return screen.container as HTMLElement;
}

// Visually hidden text is clipped to a 1px box; shown text is wider than that.
const onScreen = (el: Element | null): boolean => (el?.getBoundingClientRect().width ?? 0) > 1;
const text = (root: HTMLElement, state: string) =>
  root.querySelector(`.v-stepper__step--${state} .v-stepper__text`);

describe("VStepper layout", () => {
  it("shows the compact summary in a narrow container, whatever the window", async () => {
    const root = await inHost(320, { current: "b" });
    expect(getComputedStyle(root.querySelector(".v-stepper__compact") as Element).display)
      .toBe("flex");
    expect(onScreen(root.querySelector(".v-stepper__steps"))).toBe(false);
  });

  it("shows the full list in a wide container", async () => {
    const root = await inHost(1200, { current: "b" });
    expect(getComputedStyle(root.querySelector(".v-stepper__compact") as Element).display)
      .toBe("none");
    expect(onScreen(root.querySelector(".v-stepper__step--done .v-stepper__tag"))).toBe(true);
  });

  it("keeps only the current label in navigation mode at or below 1280px", async () => {
    const root = await inHost(1240, { modelValue: "b" });
    expect(onScreen(text(root, "current"))).toBe(true);
    expect(onScreen(text(root, "done"))).toBe(false);
    expect(onScreen(text(root, "upcoming"))).toBe(false);
  });

  it("shows every label in navigation mode above 1280px", async () => {
    const root = await inHost(1500, { modelValue: "b" });
    expect(onScreen(text(root, "done"))).toBe(true);
    expect(onScreen(text(root, "upcoming"))).toBe(true);
  });

  it("stays pinned to the top of its scroll container when sticky", async () => {
    await applyTheme("light");
    const Host = defineComponent({
      setup: () => () => h(
        "div",
        { class: "scroller", style: { height: "300px", overflow: "auto", width: "900px" } },
        [
          h("div", { style: { height: "100px" } }),
          h(VStepper, { steps: STEPS, modelValue: "b", sticky: true }),
          h("div", { style: { height: "2000px" } }),
        ],
      ),
    });
    const screen = render(Host);
    await nextTick();
    await frame();

    const scroller = screen.container.querySelector(".scroller") as HTMLElement;
    const stepper = screen.container.querySelector(".v-stepper") as HTMLElement;
    scroller.scrollTop = 800;
    await frame();

    expect(stepper.getBoundingClientRect().top)
      .toBeCloseTo(scroller.getBoundingClientRect().top, 0);
  });
});
