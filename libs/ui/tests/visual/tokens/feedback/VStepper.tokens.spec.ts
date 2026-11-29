import { nextTick } from "vue";

import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-vue";

import VStepper from "../../../../src/components/feedback/VStepper.vue";
import { applyTheme, THEME_CASES } from "../../../setup/theme";
import { tokenAsColor, tokenAsValue } from "../../../setup/tokens";

const STEPS = [
  { id: "a", label: "Collect" },
  { id: "b", label: "Verify", optional: true },
  { id: "c", label: "Finish" },
];

describe.each(THEME_CASES)("VStepper tokens — %s theme", (theme) => {
  async function renderIt(props: Record<string, unknown>): Promise<HTMLElement> {
    await applyTheme(theme);
    const screen = render(VStepper, { props: { steps: STEPS, ...props } });
    return screen.container.firstElementChild as HTMLElement;
  }

  const style = (root: HTMLElement, selector: string): CSSStyleDeclaration => {
    const el = root.querySelector(selector);
    if (!el) throw new Error(`no ${selector}`);
    return getComputedStyle(el);
  };

  describe("step marks", () => {
    it("a done step takes the success tone", async () => {
      const root = await renderIt({ current: "b" });
      const dot = style(root, ".v-stepper__step--done .v-stepper__dot");
      expect(dot.backgroundColor).toBe(tokenAsColor("--ui-success-subtle"));
      expect(dot.color).toBe(tokenAsColor("--ui-success-hover"));
      expect(style(root, ".v-stepper__step--done .v-stepper__tag").color)
        .toBe(tokenAsColor("--ui-success-hover"));
    });

    it("the current step takes the accent", async () => {
      const root = await renderIt({ current: "b" });
      const dot = style(root, ".v-stepper__step--current .v-stepper__dot");
      expect(dot.borderTopColor).toBe(tokenAsColor("--ui-primary"));
      expect(dot.color).toBe(tokenAsColor("--ui-primary-hover"));
    });

    it("an upcoming step stays on the sunken surface, edged by the border", async () => {
      const root = await renderIt({ current: "a" });
      const dot = style(root, ".v-stepper__step--upcoming .v-stepper__dot");
      expect(dot.backgroundColor).toBe(tokenAsColor("--ui-surface-sunken"));
      expect(dot.borderTopColor).toBe(tokenAsColor("--ui-border"));
      expect(dot.color).toBe(tokenAsColor("--ui-foreground-muted"));
    });

    it("an error step takes the danger tone", async () => {
      const root = await renderIt({ current: "b", status: "error", statusText: "Upload failed" });
      const dot = style(root, ".v-stepper__step--error .v-stepper__dot");
      expect(dot.backgroundColor).toBe(tokenAsColor("--ui-danger-subtle"));
      expect(dot.color).toBe(tokenAsColor("--ui-danger-hover"));
      expect(style(root, ".v-stepper__step--error .v-stepper__tag").color)
        .toBe(tokenAsColor("--ui-danger-hover"));
    });

    it("the current compact segment takes the accent", async () => {
      const root = await renderIt({ current: "b" });
      expect(style(root, ".v-stepper__segment--current").backgroundColor)
        .toBe(tokenAsColor("--ui-primary"));
    });
  });

  describe("navigation card", () => {
    it("is a resting card: surface, subtle border, xl radius, the sm elevation", async () => {
      const root = await renderIt({ modelValue: "b" });
      const card = style(root, ".v-stepper__flow");
      expect(card.backgroundColor).toBe(tokenAsColor("--ui-surface"));
      expect(card.borderTopColor).toBe(tokenAsColor("--ui-border-subtle"));
      expect(card.borderTopLeftRadius)
        .toBe(tokenAsValue("border-top-left-radius", "--ui-radius-xl"));
      expect(card.boxShadow).toBe(tokenAsValue("box-shadow", "--ui-shadow-sm"));
    });

    it("sets the meta label on the card's surface in the secondary foreground", async () => {
      const root = await renderIt({ modelValue: "b" });
      const meta = style(root, ".v-stepper__meta");
      expect(meta.backgroundColor).toBe(tokenAsColor("--ui-surface"));
      expect(meta.color).toBe(tokenAsColor("--ui-foreground-secondary"));
    });

    it("writes the guard's error in the danger colour", async () => {
      const root = await renderIt({
        modelValue: "b",
        beforeNext: () => Promise.reject(new Error("Code taken")),
      });
      const buttons = root.querySelectorAll<HTMLButtonElement>(".v-stepper__nav button");
      buttons[buttons.length - 1]?.click();
      await new Promise(resolve => setTimeout(resolve));
      await nextTick();

      const message = root.querySelector(".v-stepper__message");
      expect(message?.textContent).toContain("Code taken");
      expect(style(root, ".v-stepper__message").color).toBe(tokenAsColor("--ui-danger"));
    });

    it("writes the invalid hint muted", async () => {
      const root = await renderIt({
        steps: [{ id: "a", label: "A", valid: false, invalidText: "Pick one" }, { id: "b", label: "B" }],
        modelValue: "a",
      });
      expect(style(root, ".v-stepper__hint").color).toBe(tokenAsColor("--ui-foreground-muted"));
    });
  });
});
