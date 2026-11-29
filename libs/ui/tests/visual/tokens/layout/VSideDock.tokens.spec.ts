import { afterEach, describe, expect, it } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-vue";

import VSideDock from "../../../../src/components/layout/VSideDock.vue";
import { applyTheme, THEME_CASES } from "../../../setup/theme";
import { tokenAsColor } from "../../../setup/tokens";

const INDICATOR_TONES = {
  warning: "--ui-warning",
  error: "--ui-danger",
  info: "--ui-info",
  success: "--ui-success",
} as const;

/** The dock's row contract: last child of a `position: relative` flex row. */
const mountDock = (props: Record<string, unknown> = {}): HTMLElement => {
  const row = document.createElement("div");
  row.style.cssText = "display: flex; position: relative; height: 480px; width: 100%;";
  const main = document.createElement("main");
  main.style.cssText = "flex: 1; min-width: 0;";
  row.appendChild(main);
  document.body.appendChild(row);

  const screen = render(VSideDock, {
    props: { title: "Notes", ...props },
    slots: { default: "<p>Body</p>" },
  });
  row.append(...Array.from(screen.container.childNodes));
  return row.querySelector(".v-side-dock") as HTMLElement;
};

describe.each(THEME_CASES)("VSideDock tokens — %s theme", (theme) => {
  const mountIt = async (props: Record<string, unknown> = {}) => {
    await applyTheme(theme);
    return mountDock(props);
  };

  it("draws the strip on the surface with a border and secondary text", async () => {
    const strip = (await mountIt()).querySelector(".v-side-dock__strip") as HTMLElement;
    const style = getComputedStyle(strip);
    expect(style.backgroundColor).toBe(tokenAsColor("--ui-surface"));
    expect(style.borderTopColor).toBe(tokenAsColor("--ui-border"));

    const label = strip.querySelector(".v-side-dock__label") as HTMLElement;
    expect(getComputedStyle(label).color).toBe(tokenAsColor("--ui-foreground-secondary"));
  });

  it("paints the badge in the danger pair", async () => {
    const badge = (await mountIt({ badge: 4 })).querySelector(".v-side-dock__badge") as HTMLElement;
    const style = getComputedStyle(badge);
    expect(style.backgroundColor).toBe(tokenAsColor("--ui-danger"));
    expect(style.color).toBe(tokenAsColor("--ui-danger-foreground"));
  });

  it.each(Object.entries(INDICATOR_TONES))("paints the %s indicator from %s", async (indicator, token) => {
    const dot = (await mountIt({ indicator })).querySelector(".v-side-dock__dot") as HTMLElement;
    const style = getComputedStyle(dot);
    expect(style.backgroundColor).toBe(tokenAsColor(token));
    // The ring that separates the dot from the icon is the strip's own surface.
    expect(style.borderTopColor).toBe(tokenAsColor("--ui-surface"));
  });

  it("draws the open panel on the surface with foreground text", async () => {
    const panel = (await mountIt({ open: true })).querySelector(".v-side-dock__panel") as HTMLElement;
    const style = getComputedStyle(panel);
    expect(style.backgroundColor).toBe(tokenAsColor("--ui-surface"));
    expect(style.borderTopColor).toBe(tokenAsColor("--ui-border"));
    expect(style.color).toBe(tokenAsColor("--ui-foreground"));
  });
});

describe("VSideDock responsive modes", () => {
  afterEach(async () => {
    await page.viewport(1280, 800);
  });

  it("is a column in the row from 1280px", async () => {
    await applyTheme("light");
    const root = mountDock({ open: true });
    const panel = root.querySelector(".v-side-dock__panel") as HTMLElement;

    expect(getComputedStyle(root).position).toBe("relative");
    // clamp(300px, 22% of a 1280px row, 440px) = 300px.
    expect(root.getBoundingClientRect().width).toBeCloseTo(300, 0);
    expect(getComputedStyle(panel).position).toBe("absolute");
  });

  it("keeps the strip's 44px and floats the panel above VTable's overlay from 768 to 1279px", async () => {
    await page.viewport(1024, 800);
    await applyTheme("light");
    const root = mountDock({ open: true });
    const panel = root.querySelector(".v-side-dock__panel") as HTMLElement;

    expect(root.getBoundingClientRect().width).toBeCloseTo(44, 0);
    expect(getComputedStyle(panel).zIndex).toBe("1001");
    expect(panel.getBoundingClientRect().width).toBeCloseTo(360, 0);
  });

  it("hides the strip and covers the screen below 768px", async () => {
    await page.viewport(390, 800);
    await applyTheme("light");
    const closed = mountDock();
    expect(getComputedStyle(closed.querySelector(".v-side-dock__strip") as HTMLElement).display)
      .toBe("none");

    const open = mountDock({ open: true });
    const panel = open.querySelector(".v-side-dock__panel") as HTMLElement;
    const rect = panel.getBoundingClientRect();
    expect(getComputedStyle(panel).position).toBe("fixed");
    expect(rect.width).toBe(390);
    expect(rect.height).toBe(800);
  });
});
