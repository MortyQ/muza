import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-vue";

import VPageLoader from "../../../../src/components/feedback/VPageLoader.vue";
import { applyTheme, THEME_CASES } from "../../../setup/theme";
import { tokenAsColor } from "../../../setup/tokens";

describe.each(THEME_CASES)("VPageLoader tokens — %s theme", (theme) => {
  async function renderIt(props: Record<string, unknown> = {}): Promise<HTMLElement> {
    await applyTheme(theme);
    const screen = render(VPageLoader, {
      props: { eyebrow: "Insights", title: "Signing you in", description: "Checking access.", ...props },
    });
    return screen.container.firstElementChild as HTMLElement;
  }

  const part = (root: HTMLElement, name: string): Element => {
    const el = root.querySelector(`.v-page-loader__${name}`);
    if (!el) throw new Error(`no .v-page-loader__${name}`);
    return el;
  };

  it("draws the small page on the surface, edged by the border", async () => {
    const page = getComputedStyle(part(await renderIt(), "page"));
    expect(page.backgroundColor).toBe(tokenAsColor("--ui-surface"));
    expect(page.borderTopColor).toBe(tokenAsColor("--ui-border"));
  });

  it("fills the placeholder blocks with the border colour", async () => {
    const block = getComputedStyle(part(await renderIt(), "tile"));
    expect(block.borderTopColor).toBe(tokenAsColor("--ui-border"));
    const caption = getComputedStyle(part(await renderIt(), "caption-bar"));
    expect(caption.backgroundColor).toBe(tokenAsColor("--ui-border"));
  });

  it("draws the chart line and the eyebrow in the accent", async () => {
    const root = await renderIt();
    expect(getComputedStyle(part(root, "line")).stroke).toBe(tokenAsColor("--ui-primary"));
    expect(getComputedStyle(part(root, "eyebrow")).color).toBe(tokenAsColor("--ui-primary"));
  });

  it("writes the title in the foreground and the description muted", async () => {
    const root = await renderIt();
    expect(getComputedStyle(part(root, "title")).color).toBe(tokenAsColor("--ui-foreground"));
    expect(getComputedStyle(part(root, "description")).color)
      .toBe(tokenAsColor("--ui-foreground-muted"));
  });

  it("marks the ready tick in the success tone", async () => {
    const tick = getComputedStyle(part(await renderIt(), "tick"));
    expect(tick.color).toBe(tokenAsColor("--ui-success"));
    expect(tick.backgroundColor).toBe(tokenAsColor("--ui-success-subtle"));
  });

  it("covers the window on the page background", async () => {
    const root = await renderIt({ placement: "window" });
    const style = getComputedStyle(root);
    expect(style.position).toBe("fixed");
    expect(style.backgroundColor).toBe(tokenAsColor("--ui-background"));
  });
});
