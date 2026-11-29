import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-vue";
import { createMemoryHistory, createRouter } from "vue-router";

import VTab, { type ITab } from "../../../../src/components/layout/VTab.vue";
import { applyTheme, THEME_CASES } from "../../../setup/theme";
import { tokenAsColor } from "../../../setup/tokens";

const TABS: ITab[] = [
  { id: "open", label: "Open", count: 12 },
  { id: "closed", label: "Closed", count: 0 },
];

/** A colour expression as the browser serialises it, through the same kind of probe. */
const mixAsColor = (expression: string): string => {
  const probe = document.createElement("div");
  probe.style.color = expression;
  document.body.appendChild(probe);
  const value = getComputedStyle(probe).color;
  probe.remove();
  return value;
};

const mountTabs = async (props: Record<string, unknown> = {}): Promise<HTMLElement> => {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: "/:pathMatch(.*)*", component: { template: "<div />" } }],
  });
  await router.push("/");
  await router.isReady();
  const screen = render(VTab, {
    props: { tabs: TABS, useHash: false, ...props },
    global: { plugins: [router] },
  });
  return screen.container.firstElementChild as HTMLElement;
};

describe.each(THEME_CASES)("VTab tokens — %s theme", (theme) => {
  it("marks the active tab with the accent and leaves the rest muted", async () => {
    await applyTheme(theme);
    const [active, rest] = Array.from((await mountTabs()).querySelectorAll<HTMLElement>(".v-tab-btn"));
    expect(getComputedStyle(active).color).toBe(tokenAsColor("--ui-primary"));
    expect(getComputedStyle(rest).color).toBe(tokenAsColor("--ui-foreground-muted"));
  });

  it("tints the resting count pill from the muted foreground", async () => {
    await applyTheme(theme);
    const counts = (await mountTabs()).querySelectorAll<HTMLElement>(".v-tab__count");
    const style = getComputedStyle(counts[1]);
    expect(style.color).toBe(tokenAsColor("--ui-foreground-muted"));
    expect(style.backgroundColor)
      .toBe(mixAsColor("color-mix(in oklch, var(--ui-foreground-muted) 12%, transparent)"));
  });

  it("tints the active tab's count pill from the accent", async () => {
    await applyTheme(theme);
    const counts = (await mountTabs()).querySelectorAll<HTMLElement>(".v-tab__count");
    const style = getComputedStyle(counts[0]);
    expect(style.color).toBe(tokenAsColor("--ui-primary"));
    expect(style.backgroundColor)
      .toBe(mixAsColor("color-mix(in oklch, var(--ui-primary) 12%, transparent)"));
  });

  it("draws the loading skeleton on the raised surface", async () => {
    await applyTheme(theme);
    const item = (await mountTabs({ tabs: [], loading: true }))
      .querySelector(".v-tab__skeleton") as HTMLElement;
    expect(getComputedStyle(item).backgroundColor).toBe(tokenAsColor("--ui-surface-raised"));
  });
});
