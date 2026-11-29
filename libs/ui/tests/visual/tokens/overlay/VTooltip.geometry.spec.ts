import { afterEach, describe, expect, it } from "vitest";
import { render } from "vitest-browser-vue";

import VTooltip from "../../../../src/components/overlay/VTooltip.vue";
import { applyTheme } from "../../../setup/theme";

/**
 * The tooltip's width is decided by two rules on two elements: the inline `maxWidth` prop lands
 * on the teleported popper, the stylesheet's 20rem on the body inside it. jsdom applies neither,
 * so which one wins is only visible here.
 */

const LONG_TEXT = "A long hint that keeps going well past the width a tooltip should ever take. "
  .repeat(6);

const show = async (props: Record<string, unknown>) => {
  await applyTheme("light");
  const screen = render(VTooltip, {
    props: { delay: 0, placement: "bottom", ...props },
    slots: { default: "<button style='margin:200px'>Hover</button>" },
  });
  const root = screen.container.querySelector(".v-tooltip") as HTMLElement;
  root.dispatchEvent(new MouseEvent("mouseenter"));
  await new Promise(resolve => setTimeout(resolve, 50));

  const popper = document.body.querySelector<HTMLElement>(".v-tooltip__popper");
  const body = popper?.querySelector<HTMLElement>(".v-tooltip__body");
  if (!popper || !body) throw new Error("the tooltip did not open");
  return { popper, body };
};

const rem = (n: number) => n * parseFloat(getComputedStyle(document.documentElement).fontSize);

afterEach(() => {
  document.body.querySelectorAll(".v-tooltip__popper").forEach(el => el.remove());
});

describe("VTooltip width", () => {
  it("is capped by the stylesheet's 20rem, not the inline 800px default", async () => {
    const { popper, body } = await show({ text: LONG_TEXT });
    expect(popper.style.maxWidth).toBe("800px");
    expect(body.getBoundingClientRect().width).toBeLessThanOrEqual(rem(20) + 0.5);
    expect(body.getBoundingClientRect().width).toBeGreaterThan(rem(20) - 1);
  });

  it("shrinks to a short label, with no minimum width", async () => {
    const { body } = await show({ text: "Copy" });
    expect(body.getBoundingClientRect().width).toBeLessThan(100);
  });
});
