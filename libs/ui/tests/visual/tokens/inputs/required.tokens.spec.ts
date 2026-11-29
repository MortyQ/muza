import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-vue";

import VDatepicker from "../../../../src/components/inputs/VDatepicker.vue";
import VInput from "../../../../src/components/inputs/VInput.vue";
import VSelect from "../../../../src/components/inputs/VSelect.vue";
import { applyTheme, THEME_CASES } from "../../../setup/theme";
import { tokenAsColor, tokenAsValue } from "../../../setup/tokens";

/**
 * The required asterisk reads the danger colour in all three fields, and its copy in the legend
 * is what keeps the notch as wide as the label: a notch narrower than the label closes the border
 * over the asterisk.
 */
const FIELDS = [
  { name: "VInput", component: VInput, label: ".v-label", legend: ".v-legend", props: {} },
  {
    name: "VSelect",
    component: VSelect,
    label: ".v-select__label",
    legend: ".v-select__legend",
    props: { options: [] },
  },
  {
    name: "VDatepicker",
    component: VDatepicker,
    label: ".v-datepicker-label",
    legend: ".v-datepicker-legend",
    props: {},
  },
] as const;

describe.each(THEME_CASES)("required mark — %s theme", (theme) => {
  it.each(FIELDS)("$name draws it in --ui-danger, spaced off the label", async (field) => {
    await applyTheme(theme);
    const root = render(field.component, {
      props: { ...field.props, name: "Field", required: true },
    }).container.firstElementChild as HTMLElement;

    const mark = root.querySelector<HTMLElement>(`${field.label} > span`);
    if (!mark) throw new Error("the mark is not rendered");
    expect(mark.textContent).toBe("*");
    expect(getComputedStyle(mark).color).toBe(tokenAsColor("--ui-danger"));
    expect(getComputedStyle(mark).marginLeft)
      .toBe(tokenAsValue("margin-left", "--ui-space-2xs"));
    // The legend copy is laid out but never seen.
    const legendSpan = root.querySelector<HTMLElement>(`${field.legend} > span`);
    expect(legendSpan && getComputedStyle(legendSpan).opacity).toBe("0");
  });
});

describe("VInput attachedEnd", () => {
  it("squares the end corners of every layer and keeps the start ones", async () => {
    await applyTheme("light");
    const root = render(VInput, { props: { attachedEnd: true } })
      .container.firstElementChild as HTMLElement;
    const radius = tokenAsValue("border-radius", "--ui-radius-lg");

    for (const selector of [".v-input-container", ".v-input-field", ".v-fieldset"]) {
      const style = getComputedStyle(root.querySelector(selector)!);
      expect(style.borderTopRightRadius, selector).toBe("0px");
      expect(style.borderBottomRightRadius, selector).toBe("0px");
      expect(style.borderTopLeftRadius, selector).toBe(radius);
      expect(style.borderBottomLeftRadius, selector).toBe(radius);
    }
  });
});
