import { afterEach, describe, expect, it } from "vitest";
import { render } from "vitest-browser-vue";

import VWorkspaceContext from "../../../../src/components/navigation-sidebar/components/workspace-context/VWorkspaceContext.vue";
import { applyTheme, THEME_CASES } from "../../../setup/theme";
import { tokenAsColor, tokenAsValue } from "../../../setup/tokens";

/**
 * The workspace menu's colours, radius and weight against the tokens they are
 * written in, in both themes. The trigger's tonal fill and border are
 * `color-mix` over `--ui-primary`; the expected value is pushed through the same
 * engine so the serialisation matches.
 */

const ITEMS = [
  { id: "a", label: "Acme Corp" },
  { id: "b", label: "Beta" },
  { id: "c", label: "Gamma" },
];

const USER = { name: "Jane Doe", email: "jane@example.com", role: "Admin" };

/** What the browser computes for an arbitrary colour expression in a given property. */
const expressionAs = (property: string, expression: string): string => {
  const probe = document.createElement("div");
  probe.style.setProperty(property, expression);
  document.body.append(probe);
  const value = getComputedStyle(probe).getPropertyValue(property);
  probe.remove();
  return value;
};

const mix = (token: string, percent: number): string =>
  `color-mix(in oklch, var(${token}) ${percent}%, transparent)`;

afterEach(() => {
  document.querySelectorAll(".v-workspace-context-floating").forEach(node => node.remove());
});

describe.each(THEME_CASES)("VWorkspaceContext tokens — %s theme", (theme) => {
  const mountIt = async () => {
    await applyTheme(theme);
    const screen = render(VWorkspaceContext, {
      props: { items: ITEMS, activeId: "a", caption: "Organization", switchHeading: "Switch", user: USER },
    });
    const trigger = screen.container.querySelector<HTMLElement>(".v-workspace-context__trigger");
    if (!trigger) throw new Error("no trigger");
    return trigger;
  };

  const openMenu = async () => {
    const trigger = await mountIt();
    trigger.click();
    await new Promise(resolve => requestAnimationFrame(() => resolve(null)));
    const menu = document.querySelector<HTMLElement>(".v-workspace-context__menu");
    if (!menu) throw new Error("menu did not open");
    return menu;
  };

  it("the trigger is a primary tint with a primary border", async () => {
    const trigger = await mountIt();
    const style = getComputedStyle(trigger);
    expect(style.backgroundColor).toBe(expressionAs("background-color", mix("--ui-primary", 7)));
    expect(style.borderTopColor).toBe(expressionAs("border-top-color", mix("--ui-primary", 16)));
  });

  it("the menu sits on the overlay surface, with the border token and the xl radius", async () => {
    const menu = await openMenu();
    const style = getComputedStyle(menu);
    expect(style.backgroundColor).toBe(tokenAsColor("--ui-surface-overlay"));
    expect(style.borderTopColor).toBe(tokenAsValue("border-top-color", "--ui-border"));
    expect(style.borderTopLeftRadius).toBe(tokenAsValue("border-top-left-radius", "--ui-radius-xl"));
  });

  it("the floating wrapper behind the panel is transparent", async () => {
    await openMenu();
    const wrapper = document.querySelector<HTMLElement>(".v-workspace-context-floating");
    expect(wrapper && getComputedStyle(wrapper).backgroundColor).toBe("rgba(0, 0, 0, 0)");
  });

  it("the log-out row is danger and the check is primary", async () => {
    const menu = await openMenu();
    const danger = menu.querySelector<HTMLElement>(".v-workspace-context__item--danger");
    const check = menu.querySelector<HTMLElement>(".v-workspace-context__check");
    expect(danger && getComputedStyle(danger).color).toBe(tokenAsColor("--ui-danger"));
    expect(check && getComputedStyle(check).color).toBe(tokenAsColor("--ui-primary"));
  });

  it("the tiles cycle through the primary, success and warning tones", async () => {
    const menu = await openMenu();
    const tiles = [...menu.querySelectorAll<HTMLElement>(".v-workspace-context__item .v-workspace-context__tile")];
    expect(tiles.map(tile => getComputedStyle(tile).color)).toEqual([
      tokenAsColor("--ui-primary-foreground"),
      tokenAsColor("--ui-success-foreground"),
      tokenAsColor("--ui-warning-foreground"),
    ]);
    expect(getComputedStyle(tiles[1] as HTMLElement).backgroundImage)
      .toBe(expressionAs(
        "background-image",
        "linear-gradient(135deg, var(--ui-success-hover), var(--ui-success))",
      ));
  });

  it("the section heading carries the strong weight", async () => {
    const menu = await openMenu();
    const heading = menu.querySelector<HTMLElement>(".v-workspace-context__heading");
    expect(heading && getComputedStyle(heading).fontWeight)
      .toBe(tokenAsValue("font-weight", "--ui-weight-strong"));
  });
});
