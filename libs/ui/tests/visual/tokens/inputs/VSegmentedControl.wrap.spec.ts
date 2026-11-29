import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-vue";

import VSegmentedControl, {
  type SegmentOption,
} from "../../../../src/components/inputs/VSegmentedControl.vue";
import { applyTheme } from "../../../setup/theme";

/**
 * `wrap` lets segments flow onto new rows. The pill is placed from the selected segment's
 * measured box, so on row two it has to move down and take that row's height: jsdom measures
 * nothing, so only a real engine can say where it landed.
 */
const OPTIONS: SegmentOption[] = [
  "Amazon", "Walmart", "Target", "TikTok Shop", "Shopify", "eBay", "Etsy", "Wayfair",
].map(label => ({ label, value: label }));

const renderAt = async (width: number, modelValue: string) => {
  await applyTheme("light");
  const host = document.createElement("div");
  host.style.width = `${width}px`;
  document.body.appendChild(host);
  const screen = render(VSegmentedControl, {
    props: { options: OPTIONS, modelValue, wrap: true },
  });
  host.append(...Array.from(screen.container.childNodes));
  // The pill is placed after mount and again on the resize observer's first report.
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const root = host.querySelector<HTMLElement>(".v-segmented-control");
  if (!root) throw new Error("the control is not rendered");
  return { host, root };
};

const selected = (root: HTMLElement) =>
  root.querySelector<HTMLElement>(".v-sc__item--active")!.getBoundingClientRect();
const pill = (root: HTMLElement) =>
  root.querySelector<HTMLElement>(".v-sc__pill")!.getBoundingClientRect();

describe("VSegmentedControl wrap", () => {
  it("flows onto more than one row at 390px, inside its container", async () => {
    const { host, root } = await renderAt(390, "Amazon");
    const items = [...root.querySelectorAll<HTMLElement>(".v-sc__item")];
    const tops = new Set(items.map(i => Math.round(i.getBoundingClientRect().top)));
    expect(tops.size).toBeGreaterThan(1);
    expect(root.getBoundingClientRect().width).toBeLessThanOrEqual(390);
    host.remove();
  });

  it("keeps the single-row segment height on every row", async () => {
    const { host, root } = await renderAt(390, "Amazon");
    const heights = new Set([...root.querySelectorAll<HTMLElement>(".v-sc__item")]
      .map(i => Math.round(i.getBoundingClientRect().height)));
    expect(heights.size).toBe(1);
    host.remove();
  });

  it("draws the pill on row two, under the selected segment", async () => {
    const { host, root } = await renderAt(390, "Wayfair");
    const first = root.querySelector<HTMLElement>(".v-sc__item")!.getBoundingClientRect();
    const target = selected(root);
    expect(target.top).toBeGreaterThan(first.bottom);

    const p = pill(root);
    expect(Math.abs(p.left - target.left)).toBeLessThanOrEqual(1);
    expect(Math.abs(p.top - target.top)).toBeLessThanOrEqual(1);
    expect(Math.abs(p.width - target.width)).toBeLessThanOrEqual(1);
    expect(Math.abs(p.height - target.height)).toBeLessThanOrEqual(1);
    host.remove();
  });
});
