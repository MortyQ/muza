import { nextTick } from "vue";

import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";

import VActionMenu from "../../../src/components/overlay/VActionMenu.vue";
import VFloating from "../../../src/components/overlay/VFloating.vue";

const makeFns = () => ({ edit: vi.fn(), remove: vi.fn(), info: vi.fn() });

const menu = (props: Record<string, unknown> = {}, fns = makeFns()) => ({
  fns,
  w: mount(VActionMenu, {
    props: {
      items: [
        { id: "edit", label: "Edit", icon: "lucide:pencil", onSelect: fns.edit },
        { label: "Delete", icon: "lucide:trash", variant: "danger", onSelect: fns.remove },
        { label: "Read-only", icon: "lucide:info", variant: "ghost", onSelect: fns.info },
      ],
      ...props,
    },
    attachTo: document.body,
  }),
});

type Wrapper = ReturnType<typeof menu>["w"];

const trigger = (w: Wrapper) => w.find("button.v-action-menu__trigger");
const entries = (w: Wrapper) => w.findAll("[role=menuitem]");

const open = async (w: Wrapper) => {
  await trigger(w).trigger("click");
  await nextTick();
};

const el = (w: Wrapper, index: number): HTMLElement => {
  const node = entries(w)[index]?.element;
  if (!(node instanceof HTMLElement)) throw new Error(`no item ${index}`);
  return node;
};

describe("VActionMenu", () => {
  describe("trigger", () => {
    it("is a collapsed menu button named 'More actions' by default", () => {
      const { w } = menu();
      expect(trigger(w).attributes("aria-label")).toBe("More actions");
      expect(trigger(w).attributes("aria-haspopup")).toBe("menu");
      expect(trigger(w).attributes("aria-expanded")).toBe("false");
    });

    it("takes a custom label", () => {
      expect(trigger(menu({ label: "Row actions" }).w).attributes("aria-label")).toBe("Row actions");
    });

    it("renders no items until opened", () => {
      expect(entries(menu().w)).toHaveLength(0);
    });

    it("reports aria-expanded=true once open", async () => {
      const { w } = menu();
      await open(w);
      expect(trigger(w).attributes("aria-expanded")).toBe("true");
    });

    it("opens top-right by default and passes another placement through", () => {
      expect(menu().w.findComponent(VFloating).props("placement")).toBe("top-right");
      expect(menu({ placement: "bottom-left" }).w.findComponent(VFloating).props("placement"))
        .toBe("bottom-left");
    });
  });

  describe("items", () => {
    it("renders one menuitem per item inside a labelled menu", async () => {
      const { w } = menu();
      await open(w);

      expect(w.find("[role=menu]").attributes("aria-label")).toBe("More actions");
      expect(entries(w).map(e => e.text())).toEqual(["Edit", "Delete", "Read-only"]);
    });

    it("disables ghost items only", async () => {
      const { w } = menu();
      await open(w);
      expect(entries(w).map(e => e.attributes("disabled") !== undefined)).toEqual([false, false, true]);
    });

    it("runs onSelect once and closes the menu when an item is chosen", async () => {
      const { w, fns } = menu();
      await open(w);
      await entries(w)[1]?.trigger("click");
      await nextTick();

      expect(fns.remove).toHaveBeenCalledTimes(1);
      expect(fns.edit).not.toHaveBeenCalled();
      expect(entries(w)).toHaveLength(0);
    });

    it("does not let the click escape to a parent", async () => {
      const { w } = menu();
      const parentClick = vi.fn();
      document.body.addEventListener("click", parentClick);
      await open(w);
      parentClick.mockClear();

      await entries(w)[0]?.trigger("click");
      document.body.removeEventListener("click", parentClick);
      expect(parentClick).not.toHaveBeenCalled();
    });
  });

  describe("keyboard", () => {
    it("moves focus to the first item when it opens", async () => {
      const { w } = menu();
      await open(w);
      await nextTick();
      expect(document.activeElement).toBe(el(w, 0));
    });

    it("moves focus between items with the arrow keys, wrapping at the ends", async () => {
      const { w } = menu();
      await open(w);
      el(w, 0).focus();

      await entries(w)[0]?.trigger("keydown", { key: "ArrowDown" });
      expect(document.activeElement).toBe(el(w, 1));

      // The ghost item is disabled, so the next enabled one after Delete is Edit.
      await entries(w)[1]?.trigger("keydown", { key: "ArrowDown" });
      expect(document.activeElement).toBe(el(w, 0));

      await entries(w)[0]?.trigger("keydown", { key: "ArrowUp" });
      expect(document.activeElement).toBe(el(w, 1));
    });

    it("jumps to the first and last enabled item with Home and End", async () => {
      const { w } = menu();
      await open(w);
      el(w, 0).focus();

      await entries(w)[0]?.trigger("keydown", { key: "End" });
      expect(document.activeElement).toBe(el(w, 1));

      await entries(w)[1]?.trigger("keydown", { key: "Home" });
      expect(document.activeElement).toBe(el(w, 0));
    });

    it("closes on Tab", async () => {
      const { w } = menu();
      await open(w);
      await entries(w)[0]?.trigger("keydown", { key: "Tab" });
      await nextTick();

      expect(entries(w)).toHaveLength(0);
    });

    it("hands focus back to the trigger when the focused item disappears", async () => {
      const { w } = menu();
      await open(w);
      el(w, 0).focus();

      await entries(w)[0]?.trigger("click");
      await nextTick();
      await nextTick();
      expect(document.activeElement).toBe(trigger(w).element);
    });

    it("leaves focus alone when the user already moved it elsewhere", async () => {
      const { w } = menu();
      const elsewhere = document.createElement("input");
      document.body.appendChild(elsewhere);
      await open(w);
      elsewhere.focus();

      await entries(w)[0]?.trigger("keydown", { key: "Tab" });
      await nextTick();
      await nextTick();
      expect(document.activeElement).toBe(elsewhere);
    });
  });
});
