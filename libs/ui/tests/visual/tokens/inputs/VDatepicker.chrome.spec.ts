import { userEvent } from "@vitest/browser/context";
import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-vue";

import VDatepicker from "../../../../src/components/inputs/VDatepicker.vue";
import { applyTheme, THEME_CASES } from "../../../setup/theme";
import { tokenAsColor, tokenAsValue } from "../../../setup/tokens";

/**
 * VDatepicker restyles @vuepic/vue-datepicker from outside, through `:deep()` selectors on the
 * library's own class names. Those names changed wholesale in v13 (`dp__input` → `dp--input`), and
 * nothing in the unit project can see that: jsdom applies no CSS. These contracts render the real
 * library and check that each override still lands — if the library renames a class again, they
 * go red instead of the picker silently falling back to its stock blue theme.
 */
describe.each(THEME_CASES)("VDatepicker chrome — %s theme", (theme) => {
  // `inline` renders the menu without opening it, so the calendar is in the DOM to measure.
  async function renderPicker(props: Record<string, unknown> = {}): Promise<HTMLElement> {
    await applyTheme(theme);
    const screen = render(VDatepicker, { props: { inline: true, ...props } });
    return screen.container.firstElementChild as HTMLElement;
  }

  const find = (root: HTMLElement, selector: string): HTMLElement => {
    const el = root.querySelector<HTMLElement>(selector);
    if (!el) throw new Error(`${selector} is not rendered`);
    return el;
  };

  it("reaches the menu through the `ui` class and gives it the floating elevation", async () => {
    const menu = find(await renderPicker(), ".v-datepicker-menu");
    expect(getComputedStyle(menu).boxShadow).toBe(tokenAsValue("box-shadow", "--ui-shadow-lg"));
    expect(getComputedStyle(menu).borderRadius)
      .toBe(tokenAsValue("border-radius", "--ui-radius-lg"));
  });

  it("paints the selected day with the brand colour, not the library's blue", async () => {
    const day = find(
      await renderPicker({ modelValue: new Date(Date.UTC(2026, 0, 15)) }),
      ".dp--active",
    );
    expect(getComputedStyle(day).backgroundColor).toBe(tokenAsColor("--ui-primary"));
    expect(getComputedStyle(day).color).toBe(tokenAsColor("--ui-primary-foreground"));
  });

  it("strips the library's border off the input, which the fieldset draws instead", async () => {
    const input = find(await renderPicker({ inline: false }), ".dp--input");
    expect(getComputedStyle(input).borderTopWidth).toBe("0px");
    expect(getComputedStyle(input).color).toBe(tokenAsColor("--ui-foreground"));
  });
});

/**
 * The popup menu is teleported to <body>, out of reach of the field's scoped styles and of the
 * --dp-* variables declared on the field. These check that the mapping travels with it: a menu
 * that lost it falls back to the library's white `.dp--theme-light` palette, which only shows in
 * the dark theme.
 */
describe.each(THEME_CASES)("VDatepicker teleported menu — %s theme", (theme) => {
  async function openMenu(props: Record<string, unknown> = {}): Promise<HTMLElement> {
    await applyTheme(theme);
    const screen = render(VDatepicker, { props: { name: "Date", ...props } });
    const input = screen.container.querySelector<HTMLElement>(".dp--input");
    if (!input) throw new Error("the input is not rendered");
    await userEvent.click(input);
    const menu = document.body.querySelector<HTMLElement>(".v-datepicker-menu");
    if (!menu) throw new Error("the menu did not open");
    return menu;
  }

  it("renders at the body, outside the field", async () => {
    const menu = await openMenu();
    expect(menu.closest(".v-datepicker-wrapper")).toBeNull();
    expect(menu.closest(".dp--menu-wrapper")?.parentElement).toBe(document.body);
  });

  it("keeps the theme's --dp-* mapping on the menu", async () => {
    const menu = await openMenu();
    expect(getComputedStyle(menu).backgroundColor).toBe(tokenAsColor("--ui-input-bg"));
    expect(getComputedStyle(menu).borderTopColor).toBe(tokenAsColor("--ui-border"));
    const inner = menu.querySelector<HTMLElement>(".dp--menu-inner");
    expect(inner && getComputedStyle(inner).backgroundColor)
      .toBe(tokenAsColor("--ui-surface-raised"));
  });

  it("paints the selected day with the brand colour", async () => {
    const menu = await openMenu({ modelValue: new Date(Date.UTC(2026, 0, 15)) });
    const day = menu.querySelector<HTMLElement>(".dp--active");
    expect(day && getComputedStyle(day).backgroundColor).toBe(tokenAsColor("--ui-primary"));
  });

  it("is not clipped by an overflow ancestor, such as a modal body", async () => {
    await applyTheme(theme);
    const host = document.createElement("div");
    Object.assign(host.style, { overflow: "auto", height: "80px", width: "320px" });
    document.body.appendChild(host);
    const screen = render(VDatepicker, { props: { name: "Date" } });
    host.append(...Array.from(screen.container.childNodes));

    await userEvent.click(host.querySelector<HTMLElement>(".dp--input")!);
    const menu = document.body.querySelector<HTMLElement>(".v-datepicker-menu");
    if (!menu) throw new Error("the menu did not open");
    const rect = menu.getBoundingClientRect();
    expect(rect.bottom).toBeGreaterThan(host.getBoundingClientRect().bottom);
    // The point at the menu's centre hits the menu itself, so nothing clips or covers it.
    const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
    expect(hit && menu.contains(hit)).toBe(true);
    host.remove();
  });
});

/**
 * The label moves by transform alone (no `top`, `left` or `font-size` change), so where it lands
 * is the whole contract: centred in the field at rest with the field's type, centred on the top
 * border once raised.
 */
describe("VDatepicker floating label", () => {
  const renderLabelled = async (props: Record<string, unknown> = {}) => {
    await applyTheme("light");
    const screen = render(VDatepicker, { props: { name: "Start date", ...props } });
    const root = screen.container.firstElementChild as HTMLElement;
    const label = root.querySelector<HTMLElement>(".v-datepicker-label");
    const container = root.querySelector<HTMLElement>(".v-datepicker-container");
    if (!label || !container) throw new Error("the label is not rendered");
    return { label, container };
  };

  const middle = (r: DOMRect) => r.top + r.height / 2;

  it.each([undefined, "sm", "lg"])("rests centred in the field (size %s)", async (size) => {
    const { label, container } = await renderLabelled(size ? { size } : {});
    const l = label.getBoundingClientRect();
    expect(Math.abs(middle(l) - middle(container.getBoundingClientRect()))).toBeLessThanOrEqual(1);
    // Scaled up to the field's 13px from its declared raised size.
    expect(l.height).toBeGreaterThan(parseFloat(getComputedStyle(label).lineHeight));
  });

  it("raises onto the top border at its declared size once a value is set", async () => {
    const { label, container } = await renderLabelled({
      modelValue: new Date(Date.UTC(2026, 0, 15)),
    });
    const l = label.getBoundingClientRect();
    expect(Math.abs(middle(l) - container.getBoundingClientRect().top)).toBeLessThanOrEqual(1);
    expect(l.height).toBeCloseTo(parseFloat(getComputedStyle(label).lineHeight), 0);
  });
});
