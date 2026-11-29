import { mount } from "@vue/test-utils";
import { beforeEach, describe, expect, it } from "vitest";

import VBulkActionBar from "../../../src/components/overlay/VBulkActionBar.vue";
import { TABLE_FULLSCREEN_MODAL_ID } from "../../../src/components/table/composables/useTableFullScreen";
import { useModalRegisterer } from "../../../src/composables/useModalRegister";

beforeEach(() => {
  useModalRegisterer().modals.value.clear();
});

const bar = (props: Record<string, unknown> = {}, slots: Record<string, string> = {}) =>
  mount(VBulkActionBar, {
    props: { modelValue: [], ...props },
    slots,
  });

type Wrapper = ReturnType<typeof bar>;

const root = (w: Wrapper) => w.find(".v-bulk-action-bar");
const clearButton = (w: Wrapper) => w.find(".v-bulk-action-bar__clear");
const selectAllButton = (w: Wrapper) => w.find(".v-bulk-action-bar__select-all");
const zIndexOf = (w: Wrapper): number =>
  Number(/--v-bulk-action-bar-z:\s*(\d+)/.exec(root(w).attributes("style") ?? "")?.[1]);

describe("VBulkActionBar", () => {
  it("renders nothing while nothing is selected", () => {
    expect(root(bar({ modelValue: [] })).exists()).toBe(false);
  });

  it("appears once something is selected, with the count", () => {
    const w = bar({ modelValue: [1, 2] });
    expect(root(w).exists()).toBe(true);
    expect(w.find(".v-bulk-action-bar__badge").text()).toBe("2");
    expect(w.find(".v-bulk-action-bar__count").text()).toBe("2selected");
  });

  it("hides again once the selection is emptied from outside", async () => {
    const w = bar({ modelValue: [1, 2] });
    await w.setProps({ modelValue: [] });
    expect(root(w).exists()).toBe(false);
  });

  describe("select all", () => {
    it("is not rendered without an items list", () => {
      expect(selectAllButton(bar({ modelValue: [1] })).exists()).toBe(false);
    });

    it("is not rendered once everything selectable is already selected", () => {
      expect(selectAllButton(bar({ modelValue: [1, 2], items: [1, 2] })).exists()).toBe(false);
    });

    it("names the total and selects everything on click", async () => {
      const w = bar({ modelValue: [1, 2], items: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] });
      expect(selectAllButton(w).text()).toBe("Select all 10");

      await selectAllButton(w).trigger("click");
      expect(w.emitted("update:modelValue")?.[0]).toEqual([[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]]);
    });
  });

  describe("clear", () => {
    it("empties the selection and emits clear", async () => {
      const w = bar({ modelValue: [1, 2] });
      expect(clearButton(w).attributes("aria-label")).toBe("Clear selection");
      await clearButton(w).trigger("click");

      expect(w.emitted("update:modelValue")?.[0]).toEqual([[]]);
      expect(w.emitted("clear")).toHaveLength(1);
    });
  });

  describe("actions slot", () => {
    it("renders the consumer's domain-specific controls", () => {
      const w = bar({ modelValue: [1] }, { actions: "<button class='approve'>Approve</button>" });
      expect(w.find(".v-bulk-action-bar .approve").exists()).toBe(true);
    });
  });

  describe("clearOn", () => {
    it("does nothing on mount, even with a value already set", () => {
      expect(bar({ modelValue: [1], clearOn: "page-1" }).emitted("clear")).toBeUndefined();
    });

    it("clears the selection once the watched value changes", async () => {
      const w = bar({ modelValue: [1], clearOn: { status: "a" } });
      await w.setProps({ clearOn: { status: "b" } });

      expect(w.emitted("update:modelValue")?.[0]).toEqual([[]]);
      expect(w.emitted("clear")).toHaveLength(1);
    });

    it("compares by serialized value, so an equivalent new object is not a change", async () => {
      const w = bar({ modelValue: [1], clearOn: { page: 1 } });
      await w.setProps({ clearOn: { page: 1 } });

      expect(w.emitted("clear")).toBeUndefined();
    });

    it("emits nothing when there was no selection to clear", async () => {
      const w = bar({ modelValue: [], clearOn: "page-1" });
      await w.setProps({ clearOn: "page-2" });

      expect(w.emitted("clear")).toBeUndefined();
      expect(w.emitted("update:modelValue")).toBeUndefined();
    });
  });

  describe("stacking", () => {
    it("sits at its own layer while the table is not fullscreen", () => {
      expect(zIndexOf(bar({ modelValue: [1] }))).toBe(50);
    });

    it("renders above a fullscreen table", async () => {
      const registry = useModalRegisterer();
      const w = bar({ modelValue: [1] });
      registry.open(TABLE_FULLSCREEN_MODAL_ID);
      await w.vm.$nextTick();

      // The panel paints at its registry z-index + 1.
      expect(zIndexOf(w)).toBeGreaterThan(registry.getZIndex.value(TABLE_FULLSCREEN_MODAL_ID) + 1);
    });

    it("does not delete the shared fullscreen entry when it unmounts", () => {
      const w = bar({ modelValue: [1] });
      w.unmount();
      expect(useModalRegisterer().modals.value.has(TABLE_FULLSCREEN_MODAL_ID)).toBe(true);
    });
  });
});
