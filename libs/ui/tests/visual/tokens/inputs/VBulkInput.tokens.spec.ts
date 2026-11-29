import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-vue";

import VCopyButton from "../../../../src/components/base/VCopyButton.vue";
import VBulkInput from "../../../../src/components/inputs/VBulkInput.vue";
import VBulkInputEditor from "../../../../src/components/inputs/VBulkInputEditor.vue";
import VFilterPopover from "../../../../src/components/inputs/VFilterPopover.vue";
import { applyTheme, THEME_CASES } from "../../../setup/theme";
import { tokenAsColor, tokenAsValue } from "../../../setup/tokens";

/**
 * Token contracts for group 4 of port-core-components: the bulk-list editor's meta line, the list
 * state of `VBulkInput`, the filter popover's trigger, and the copy button.
 */
describe.each(THEME_CASES)("bulk input, filter popover and copy button — %s theme", (theme) => {
  const mountRoot = async (
    component: unknown,
    props: Record<string, unknown>,
  ): Promise<HTMLElement> => {
    await applyTheme(theme);
    // `render` is typed per component; the cases below pass each one its own props.
    const screen = render(component as Parameters<typeof render>[0], { props });
    return screen.container.firstElementChild as HTMLElement;
  };

  const must = (root: ParentNode, selector: string): HTMLElement => {
    const el = root.querySelector<HTMLElement>(selector);
    if (!el) throw new Error(`${selector} is not rendered`);
    return el;
  };

  describe("VBulkInputEditor", () => {
    const editor = () => mountRoot(VBulkInputEditor, { items: ["A1", "A2", "A1"], title: "Items" });

    it("draws the duplicates count in --ui-warning", async () => {
      expect(getComputedStyle(must(await editor(), ".v-bulk-editor__dupes")).color)
        .toBe(tokenAsColor("--ui-warning"));
    });

    it("draws the separator hint and the counts in --ui-foreground-muted", async () => {
      const root = await editor();
      expect(getComputedStyle(must(root, ".v-bulk-editor__hint")).color)
        .toBe(tokenAsColor("--ui-foreground-muted"));
      expect(getComputedStyle(must(root, ".v-bulk-editor__count")).color)
        .toBe(tokenAsColor("--ui-foreground-muted"));
    });

    it("sets the textarea on the field surface and border", async () => {
      const area = getComputedStyle(must(await editor(), ".v-bulk-editor__textarea"));
      expect(area.backgroundColor).toBe(tokenAsColor("--ui-input-bg"));
      expect(area.borderTopColor).toBe(tokenAsColor("--ui-input-border"));
      expect(area.borderRadius).toBe(tokenAsValue("border-radius", "--ui-radius-lg"));
    });
  });

  describe("VBulkInput list state", () => {
    const list = () => mountRoot(VBulkInput, { modelValue: ["A1", "A2", "A3"] });

    it("wears the field's chrome, with its end squared onto the button", async () => {
      const root = await list();
      const field = getComputedStyle(must(root, ".v-bulk-input__chip-field"));
      expect(field.backgroundColor).toBe(tokenAsColor("--ui-input-bg"));
      expect(field.borderTopColor).toBe(tokenAsColor("--ui-input-border"));
      expect(field.height).toBe(tokenAsValue("height", "--ui-control-h"));
      expect(field.borderTopRightRadius).toBe("0px");

      const button = getComputedStyle(must(root, ".v-bulk-input__button"));
      expect(button.borderTopLeftRadius).toBe("0px");
      expect(button.borderBottomLeftRadius).toBe("0px");
    });

    it("squares the single-value field's end", async () => {
      const root = await mountRoot(VBulkInput, { modelValue: ["A1"] });
      expect(getComputedStyle(must(root, ".v-input-container")).borderTopRightRadius).toBe("0px");
    });
  });

  describe("VFilterPopover trigger", () => {
    const groups = [{
      key: "status",
      title: "Status",
      defaultValue: "all",
      options: [{ label: "All", value: "all" }, { label: "Archived", value: "archived" }],
    }];

    it("draws the count badge in the accent and the summary in secondary text", async () => {
      const root = await mountRoot(VFilterPopover, { groups, modelValue: { status: "archived" } });
      const count = getComputedStyle(must(root, ".v-filter-popover__count"));
      expect(count.backgroundColor).toBe(tokenAsColor("--ui-primary"));
      expect(count.color).toBe(tokenAsColor("--ui-primary-foreground"));
      expect(getComputedStyle(must(root, ".v-filter-popover__summary")).color)
        .toBe(tokenAsColor("--ui-foreground-secondary"));
    });

    it("truncates only the summary inside a narrow container", async () => {
      await applyTheme(theme);
      const host = document.createElement("div");
      host.style.width = "140px";
      document.body.append(host);
      const long = [{
        ...groups[0],
        options: [...groups[0].options, { label: "A very long option label indeed", value: "long" }],
      }];
      render(VFilterPopover, {
        props: { groups: long, modelValue: { status: "long" } },
        container: host,
      });
      const trigger = must(host, ".v-filter-popover__trigger");
      const summary = must(host, ".v-filter-popover__summary");
      expect(trigger.getBoundingClientRect().width).toBeLessThanOrEqual(140);
      expect(summary.scrollWidth).toBeGreaterThan(summary.clientWidth);
      expect(must(host, ".v-filter-popover__count").textContent?.trim()).toBe("1");
      host.remove();
    });
  });

  describe("VCopyButton", () => {
    it("rests in secondary text on a transparent ground, with the small radius", async () => {
      const button = must(await mountRoot(VCopyButton, { value: "SKU-1" }), ".v-copy-button");
      const style = getComputedStyle(button);
      expect(style.color).toBe(tokenAsColor("--ui-foreground-secondary"));
      expect(style.backgroundColor).toBe("rgba(0, 0, 0, 0)");
      expect(style.borderRadius).toBe(tokenAsValue("border-radius", "--ui-radius"));
    });
  });
});
