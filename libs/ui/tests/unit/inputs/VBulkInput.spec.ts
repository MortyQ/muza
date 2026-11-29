import { defineComponent, h, nextTick, ref } from "vue";

import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import VBulkInput from "../../../src/components/inputs/VBulkInput.vue";

const stubs = { Icon: true };

/**
 * Mounted through a host with a real v-model, so the field reads back what it emitted. `updates`
 * records every emission: "the value changes once" is a claim about emissions, not about the end
 * state.
 */
const bulk = (props: Record<string, unknown> = {}, initial: string[] = []) => {
  const model = ref<string[]>(initial);
  const updates: string[][] = [];

  const Host = defineComponent({
    setup: () => () =>
      h(VBulkInput, {
        ...props,
        modelValue: model.value,
        "onUpdate:modelValue": (value: string[]) => {
          updates.push(value);
          model.value = value;
        },
      }),
  });

  return { wrapper: mount(Host, { global: { stubs } }), model, updates };
};

type Bulk = ReturnType<typeof bulk>["wrapper"];

const field = (w: Bulk) => w.find(".v-input-field");
const fieldValue = (w: Bulk) => (field(w).element as HTMLInputElement).value;
const type = async (w: Bulk, text: string) => { await field(w).setValue(text); };
const chip = (w: Bulk) => w.find(".v-chip");
const listButton = (w: Bulk) => w.find(".v-bulk-input__button");
const chipField = (w: Bulk) => w.find(".v-bulk-input__chip-field");
const editorArea = (w: Bulk) => w.find(".v-bulk-editor__textarea");
const editorButton = (w: Bulk, text: string) =>
  w.findAll(".v-bulk-editor button").find(b => b.text() === text)!;

/** A real, cancelable event: `defaultPrevented` is how a paste is told apart from typing. */
const paste = (w: Bulk, text: string): Event => {
  const event = new Event("paste", { bubbles: true, cancelable: true });

  Object.assign(event, { clipboardData: { getData: () => text } });
  field(w).element.dispatchEvent(event);

  return event;
};

describe("VBulkInput", () => {
  describe("single value", () => {
    it("emits a one-item list for a typed value", async () => {
      const { wrapper, model } = bulk();

      await type(wrapper, "B0C4XQ2M1L");

      expect(model.value).toEqual(["B0C4XQ2M1L"]);
    });

    it("emits an empty list once the text is deleted", async () => {
      const { wrapper, model } = bulk({}, ["A1"]);

      await type(wrapper, "");

      expect(model.value).toEqual([]);
    });

    it("shows the value it was given", () => {
      expect(fieldValue(bulk({}, ["A1"]).wrapper)).toBe("A1");
    });

    it("keeps a trailing separator in the text while the field has focus", async () => {
      const { wrapper, model } = bulk();

      await type(wrapper, "A1,");

      expect(fieldValue(wrapper)).toBe("A1,");
      expect(model.value).toEqual(["A1"]);

      await type(wrapper, "A1");

      expect(fieldValue(wrapper)).toBe("A1");
    });

    it("shows the parsed item again after blur", async () => {
      const { wrapper } = bulk();

      await type(wrapper, "A1,");
      await field(wrapper).trigger("focusout");

      expect(fieldValue(wrapper)).toBe("A1");
    });

    it("shows no leading icon by default and the icon when given", () => {
      expect(bulk().wrapper.find(".v-input-icon-left").exists()).toBe(false);
      expect(bulk({ icon: "lucide:search" }).wrapper.find(".v-input-icon-left").exists()).toBe(true);
    });

    it("passes the floating name and the attached end to the field", () => {
      const { wrapper } = bulk({ name: "Search SKU/ASIN" });

      expect(wrapper.find(".v-label").text()).toBe("Search SKU/ASIN");
      expect(wrapper.find(".v-input-wrapper").classes()).toContain("v-input--attached-end");
    });

    it("clears at once with the field's own clear button", async () => {
      vi.useFakeTimers();

      try {
        const { wrapper, updates } = bulk({ debounce: 800 }, ["A1"]);

        await wrapper.find(".v-input-clear-btn").trigger("click");

        expect(updates).toEqual([[]]);
      }
      finally {
        vi.useRealTimers();
      }
    });
  });

  describe("debounced typing", () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it("changes the value once, after the delay following the last keystroke", async () => {
      const { wrapper, updates } = bulk({ debounce: 800 });

      for (const text of ["A", "A1", "A12", "A123", "A1234"]) {
        await type(wrapper, text);
        vi.advanceTimersByTime(200);
      }

      expect(updates).toHaveLength(0);

      vi.advanceTimersByTime(599);
      expect(updates).toHaveLength(0);

      vi.advanceTimersByTime(1);
      expect(updates).toEqual([["A1234"]]);
    });

    it("uses 800 ms for `true`", async () => {
      const { wrapper, updates } = bulk({ debounce: true });

      await type(wrapper, "A1");
      vi.advanceTimersByTime(799);
      expect(updates).toHaveLength(0);

      vi.advanceTimersByTime(1);
      expect(updates).toEqual([["A1"]]);
    });

    it("emits what was typed when the field is left before the delay", async () => {
      const { wrapper, model, updates } = bulk({ debounce: 800 });

      await type(wrapper, "A1");
      await field(wrapper).trigger("focusout");

      expect(model.value).toEqual(["A1"]);
      expect(fieldValue(wrapper)).toBe("A1");

      vi.advanceTimersByTime(2000);
      expect(updates).toHaveLength(1);
    });

    it("emits a pasted list immediately", async () => {
      const { wrapper, updates } = bulk({ debounce: 800 });

      const event = paste(wrapper, "A1\nA2\nA3");
      await nextTick();

      expect(event.defaultPrevented).toBe(true);
      expect(updates).toEqual([["A1", "A2", "A3"]]);
    });

    it("turns typed text with a second item into the chip after the delay", async () => {
      const { wrapper, updates } = bulk({ debounce: 800 });

      await type(wrapper, "A1,A2");
      expect(chip(wrapper).exists()).toBe(false);

      vi.advanceTimersByTime(800);
      await nextTick();

      expect(updates).toEqual([["A1", "A2"]]);
      expect(chip(wrapper).exists()).toBe(true);
    });
  });

  describe("list chip", () => {
    it("collapses a pasted list into one chip with the count", async () => {
      const { wrapper, model } = bulk({ chipLabel: "SKU/ASIN" });
      const ids = Array.from({ length: 12 }, (_, index) => `ID-${index}`);

      const event = paste(wrapper, ids.join("\n"));
      await nextTick();

      expect(event.defaultPrevented).toBe(true);
      expect(model.value).toEqual(ids);
      expect(wrapper.findAll(".v-chip")).toHaveLength(1);
      expect(chip(wrapper).text()).toContain("SKU/ASIN 12");
      expect(field(wrapper).exists()).toBe(false);
    });

    it("inserts a single pasted value as typing, with no chip", async () => {
      const { wrapper, updates } = bulk();

      const event = paste(wrapper, "B0ABC123");
      await nextTick();

      expect(event.defaultPrevented).toBe(false);
      expect(updates).toHaveLength(0);
      expect(chip(wrapper).exists()).toBe(false);
    });

    it("counts a pasted spreadsheet row", async () => {
      const { wrapper } = bulk({ chipLabel: "SKU/ASIN" });

      paste(wrapper, "A1\tA2\tA3");
      await nextTick();

      expect(chip(wrapper).text()).toContain("SKU/ASIN 3");
    });

    it("drops repeats from a pasted list", async () => {
      const { wrapper, model } = bulk();

      paste(wrapper, "A1\nA2\nA1");
      await nextTick();

      expect(model.value).toEqual(["A1", "A2"]);
    });

    it("switches to the chip when typing yields a second item", async () => {
      const { wrapper, model } = bulk();

      await type(wrapper, "A1, A2");

      expect(model.value).toEqual(["A1", "A2"]);
      expect(chip(wrapper).exists()).toBe(true);
    });

    it("empties the value when the chip is removed and shows an empty field again", async () => {
      const { wrapper, model } = bulk({}, ["A1", "A2", "A3"]);

      await wrapper.find(".v-chip__close").trigger("click");

      expect(model.value).toEqual([]);
      expect(chip(wrapper).exists()).toBe(false);
      expect(fieldValue(wrapper)).toBe("");
      expect(wrapper.find(".v-bulk-editor").exists()).toBe(false);
    });

    it("shows the leading icon in the chip field when given", () => {
      expect(bulk({ icon: "lucide:search" }, ["A", "B"]).wrapper
        .find(".v-bulk-input__chip-field .v-bulk-input__icon").exists()).toBe(true);
      expect(bulk({}, ["A", "B"]).wrapper.find(".v-bulk-input__icon").exists()).toBe(false);
    });
  });

  describe("List / Edit button", () => {
    it.each([
      [[], "List", "v-button--neutral"],
      [["A1"], "List", "v-button--neutral"],
      [["A1", "A2", "A3"], "Edit", "v-button--primary"],
    ])("for %j reads %s", (items, label, variant) => {
      const button = listButton(bulk({}, items).wrapper);

      expect(button.text()).toBe(label);
      expect(button.classes()).toContain(variant);
    });

    it("follows the value as it becomes a list", async () => {
      const { wrapper } = bulk();

      expect(listButton(wrapper).text()).toBe("List");

      paste(wrapper, "A1\nA2\nA3");
      await nextTick();

      expect(listButton(wrapper).text()).toBe("Edit");
    });

    it("opens the editor on an empty field", async () => {
      const { wrapper } = bulk();

      await listButton(wrapper).trigger("click");

      expect(wrapper.find(".v-bulk-editor").exists()).toBe(true);
      expect((editorArea(wrapper).element as HTMLTextAreaElement).value).toBe("");
    });

    it("opens the editor with a single value on its first line", async () => {
      const { wrapper } = bulk({}, ["A1"]);

      await listButton(wrapper).trigger("click");

      expect((editorArea(wrapper).element as HTMLTextAreaElement).value).toBe("A1");
    });

    it("opens the editor with the whole list from the chip field", async () => {
      const { wrapper } = bulk({}, ["A1", "A2", "A3"]);

      await chipField(wrapper).trigger("click");

      expect((editorArea(wrapper).element as HTMLTextAreaElement).value).toBe("A1\nA2\nA3");
    });

    it("does not open the editor from the chip's remove control", async () => {
      const { wrapper } = bulk({}, ["A1", "A2"]);

      await wrapper.find(".v-chip__close").trigger("click");

      expect(wrapper.find(".v-bulk-editor").exists()).toBe(false);
    });

    it("opens the editor with the keyboard on the chip field", async () => {
      const { wrapper } = bulk({}, ["A1", "A2"]);

      await chipField(wrapper).trigger("keydown", { key: "Enter" });

      expect(wrapper.find(".v-bulk-editor").exists()).toBe(true);
    });

    it("flushes pending typed text before the editor opens", async () => {
      vi.useFakeTimers();

      try {
        const { wrapper } = bulk({ debounce: 800 });

        await type(wrapper, "A1");
        await field(wrapper).trigger("focusout");
        await listButton(wrapper).trigger("click");

        expect((editorArea(wrapper).element as HTMLTextAreaElement).value).toBe("A1");
      }
      finally {
        vi.useRealTimers();
      }
    });
  });

  describe("list editor", () => {
    it("applies the unique items and closes", async () => {
      const { wrapper, model } = bulk({ chipLabel: "SKU/ASIN" });

      await listButton(wrapper).trigger("click");
      await editorArea(wrapper).setValue("A1\nA2\nA1\nA3");
      await editorButton(wrapper, "Apply").trigger("click");
      await flushPromises();

      expect(model.value).toEqual(["A1", "A2", "A3"]);
      expect(chip(wrapper).text()).toContain("SKU/ASIN 3");
      expect(wrapper.find(".v-bulk-editor").exists()).toBe(false);
    });

    it("shows one applied item as typed text, with no chip", async () => {
      const { wrapper, model } = bulk({}, ["A1", "A2"]);

      await chipField(wrapper).trigger("click");
      await editorArea(wrapper).setValue("B7");
      await editorButton(wrapper, "Apply").trigger("click");
      await flushPromises();

      expect(model.value).toEqual(["B7"]);
      expect(chip(wrapper).exists()).toBe(false);
      expect(fieldValue(wrapper)).toBe("B7");
      expect(listButton(wrapper).text()).toBe("List");
    });

    it("leaves the value unchanged on Cancel", async () => {
      const { wrapper, model, updates } = bulk({}, ["A1", "A2", "A3"]);

      await chipField(wrapper).trigger("click");
      await editorArea(wrapper).setValue("A1");
      await editorButton(wrapper, "Cancel").trigger("click");
      await flushPromises();

      expect(updates).toHaveLength(0);
      expect(model.value).toEqual(["A1", "A2", "A3"]);
      expect(chip(wrapper).text()).toContain("Items 3");
      expect(wrapper.find(".v-bulk-editor").exists()).toBe(false);
    });

    it("empties the value on Clear then Apply, not on Clear alone", async () => {
      const { wrapper, model, updates } = bulk({}, ["A1", "A2"]);

      await chipField(wrapper).trigger("click");
      await editorButton(wrapper, "Clear").trigger("click");

      expect(updates).toHaveLength(0);

      await editorButton(wrapper, "Apply").trigger("click");
      await flushPromises();

      expect(model.value).toEqual([]);
      expect(chip(wrapper).exists()).toBe(false);
    });

    it("seeds the editor again on every open", async () => {
      const { wrapper } = bulk({}, ["A1", "A2"]);

      await chipField(wrapper).trigger("click");
      await editorArea(wrapper).setValue("changed");
      await editorButton(wrapper, "Cancel").trigger("click");
      await flushPromises();
      await chipField(wrapper).trigger("click");

      expect((editorArea(wrapper).element as HTMLTextAreaElement).value).toBe("A1\nA2");
    });
  });

  describe("separators", () => {
    it("splits on the custom separators only and keeps a comma inside an identifier", async () => {
      const { wrapper, model } = bulk({ separators: ["|"] });

      paste(wrapper, "A,1|A2|A3");
      await nextTick();

      expect(model.value).toEqual(["A,1", "A2", "A3"]);
    });

    it("keeps typed text with a default separator as one item under custom separators", async () => {
      const { wrapper, model } = bulk({ separators: ["|"] });

      await type(wrapper, "A1,A2");

      expect(model.value).toEqual(["A1,A2"]);
      expect(chip(wrapper).exists()).toBe(false);
    });

    it("falls back to the default for an empty list", async () => {
      const { wrapper, model } = bulk({ separators: [] });

      paste(wrapper, "A1,A2");
      await nextTick();

      expect(model.value).toEqual(["A1", "A2"]);
    });

    it("names the separators in the editor hint", async () => {
      const { wrapper } = bulk();

      await listButton(wrapper).trigger("click");

      expect(wrapper.find(".v-bulk-editor").text())
        .toContain("Separate by new line, comma, semicolon or tab");
    });

    it("passes the separators to the editor", async () => {
      const { wrapper, model } = bulk({ separators: ["|"] });

      await listButton(wrapper).trigger("click");
      await editorArea(wrapper).setValue("A,1|A2");
      await editorButton(wrapper, "Apply").trigger("click");
      await flushPromises();

      expect(model.value).toEqual(["A,1", "A2"]);
    });
  });

  describe("texts", () => {
    it("falls back to neutral wording", async () => {
      const { wrapper } = bulk();

      await listButton(wrapper).trigger("click");
      await editorArea(wrapper).setValue("A\nB\nC\nD");
      await editorButton(wrapper, "Apply").trigger("click");
      await flushPromises();

      expect(chip(wrapper).text()).toContain("Items 4");

      await chipField(wrapper).trigger("click");

      expect(wrapper.find(".v-bulk-editor__title").text()).toBe("Items");
    });

    it("takes the list title from the consumer", async () => {
      const { wrapper } = bulk({ chipLabel: "SKU/ASIN", listTitle: "SKU / ASIN list" });

      await listButton(wrapper).trigger("click");

      expect(wrapper.find(".v-bulk-editor__title").text()).toBe("SKU / ASIN list");
    });

    it("defaults the list title to the chip label", async () => {
      const { wrapper } = bulk({ chipLabel: "SKU/ASIN" });

      await listButton(wrapper).trigger("click");

      expect(wrapper.find(".v-bulk-editor__title").text()).toBe("SKU/ASIN");
    });
  });
});
