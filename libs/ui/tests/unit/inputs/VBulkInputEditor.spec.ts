import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import VBulkInputEditor from "../../../src/components/inputs/VBulkInputEditor.vue";

const stubs = { Icon: true };

const editor = (props: Record<string, unknown> = {}) =>
  mount(VBulkInputEditor, {
    props: { items: [], title: "Items", ...props },
    global: { stubs },
  });

const area = (w: ReturnType<typeof editor>) => w.find("textarea");
const button = (w: ReturnType<typeof editor>, text: string) =>
  w.findAll("button").find(b => b.text() === text)!;

describe("VBulkInputEditor", () => {
  it("seeds the textarea with the items, one per line, under the title", () => {
    const w = editor({ items: ["A1", "A2"], title: "SKU list" });

    expect((area(w).element as HTMLTextAreaElement).value).toBe("A1\nA2");
    expect(w.text()).toContain("SKU list");
    expect(w.text()).toContain("2 items");
  });

  it("is seeded once: a later change of items does not overwrite the draft", async () => {
    const w = editor({ items: ["A1"] });

    await area(w).setValue("typed");
    await w.setProps({ items: ["Z9"] });

    expect((area(w).element as HTMLTextAreaElement).value).toBe("typed");
  });

  describe("Duplicates", () => {
    it("reports unique and duplicates removed, and applies the unique items", async () => {
      const lines = Array.from({ length: 245 }, (_, index) => `SKU-${index}`);
      const w = editor();

      await area(w).setValue([...lines, "SKU-0", "SKU-1", "SKU-2"].join("\n"));

      expect(w.text()).toContain("245 unique");
      expect(w.text()).toContain("3 duplicates removed");

      await button(w, "Apply").trigger("click");

      expect(w.emitted("apply")![0][0]).toEqual(lines);
    });

    it("shows no duplicates line when there are none", async () => {
      const w = editor({ items: ["A1", "A2"] });

      expect(w.text()).not.toContain("duplicates removed");
    });
  });

  describe("Cancel", () => {
    it("emits cancel and no apply", async () => {
      const w = editor({ items: ["A1", "A2"] });

      await area(w).setValue("A1");
      await button(w, "Cancel").trigger("click");

      expect(w.emitted("cancel")).toHaveLength(1);
      expect(w.emitted("apply")).toBeUndefined();
    });
  });

  describe("Apply an empty editor", () => {
    it("Clear empties the draft only, Apply then emits an empty list", async () => {
      const w = editor({ items: ["A1", "A2"] });

      await button(w, "Clear").trigger("click");

      expect((area(w).element as HTMLTextAreaElement).value).toBe("");
      expect(w.emitted("apply")).toBeUndefined();

      await button(w, "Apply").trigger("click");

      expect(w.emitted("apply")![0][0]).toEqual([]);
    });
  });

  describe("Hint", () => {
    it("names the default separators", () => {
      expect(editor().text()).toContain("Separate by new line, comma, semicolon or tab");
    });

    it("names the separators in use", () => {
      expect(editor({ separators: ["|"] }).text()).toContain("Separate by pipe");
    });

    it("parses with the separators in use", async () => {
      const w = editor({ separators: ["|"] });

      await area(w).setValue("A,1|A2");
      await button(w, "Apply").trigger("click");

      expect(w.emitted("apply")![0][0]).toEqual(["A,1", "A2"]);
    });
  });
});
