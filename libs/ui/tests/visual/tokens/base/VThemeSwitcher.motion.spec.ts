import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-vue";

import VThemeSwitcher from "../../../../src/components/base/VThemeSwitcher.vue";
import { applyTheme } from "../../../setup/theme";

/**
 * The browser project switches every transition off globally (tests/setup/browser.ts), so a
 * computed `transition` reads `none` whatever the stylesheet says. What is asserted instead is
 * the rule the stylesheet ships: under `prefers-reduced-motion: reduce` the toggle's thumb, the
 * one part that slides, has no transition.
 */
const reducedMotionRulesFor = (selectorPart: string): CSSStyleRule[] => {
  const found: CSSStyleRule[] = [];
  const walk = (rules: CSSRuleList, inReduced: boolean) => {
    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSMediaRule) {
        const reduced = rule.conditionText.includes("prefers-reduced-motion: reduce");
        walk(rule.cssRules, inReduced || reduced);
      }
      else if (rule instanceof CSSStyleRule) {
        if (inReduced && rule.selectorText.includes(selectorPart)) found.push(rule);
        if (rule.cssRules?.length) walk(rule.cssRules, inReduced);
      }
    }
  };
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      walk(sheet.cssRules, false);
    }
    catch {
      // A cross-origin sheet cannot be read; none of ours is one.
    }
  }
  return found;
};

const THEMES = [
  { value: "light", label: "Light", icon: "lucide:sun" },
  { value: "dark", label: "Dark", icon: "lucide:moon" },
];

describe("VThemeSwitcher reduced motion", () => {
  it("drops the thumb's slide under prefers-reduced-motion", async () => {
    await applyTheme("light");
    const root = render(VThemeSwitcher, {
      props: { themes: THEMES, modelValue: "light", variant: "toggle" },
    })
      .container.firstElementChild as HTMLElement;
    const thumb = root.querySelector<HTMLElement>(".v-ts__thumb");
    if (!thumb) throw new Error("the thumb is not rendered");

    const rules = reducedMotionRulesFor("v-ts__thumb");
    expect(rules.length).toBeGreaterThan(0);
    expect(rules.some(r => thumb.matches(r.selectorText)
      && ["none", "none 0s ease 0s", "all 0s ease 0s"].includes(r.style.transition))).toBe(true);
  });
});
