import { defineComponent, nextTick, ref } from "vue";

import { flushPromises, mount, type VueWrapper } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";

import VSideDock from "../../../src/components/layout/VSideDock.vue";

const stubs = { Icon: true };

type DockProps = Record<string, unknown>;

const dock = (props: DockProps = {}, slots: Record<string, string> = {}) =>
  mount(VSideDock, {
    props: { title: "Notes", ...props },
    slots,
    global: { stubs },
    attachTo: document.body,
  });

/** A parent holding the model, so `v-model:open` round-trips like it does in an app. */
const controlled = (initial = false, extra: DockProps = {}, slot = "<p class='body'>Body</p>") => {
  const Host = defineComponent({
    components: { VSideDock },
    setup: () => ({ open: ref(initial), extra }),
    template: `
      <div>
        <button class="opener" type="button" @click="open = true">Open</button>
        <VSideDock v-model:open="open" title="Notes" v-bind="extra">${slot}</VSideDock>
      </div>`,
  });
  return mount(Host, { global: { stubs }, attachTo: document.body });
};

const strip = (w: VueWrapper) => w.find(".v-side-dock__strip");
const panel = (w: VueWrapper) => w.find(".v-side-dock__panel");
const isShown = (el: ReturnType<VueWrapper["find"]>) =>
  el.exists() && (el.element as HTMLElement).style.display !== "none";

/**
 * jsdom has no layout, so `offsetParent` is always null and the dock would always treat the
 * strip as hidden (the phone case). Tests that want the desktop case make it visible.
 */
const original = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "offsetParent");
const stripVisible = (visible: boolean) => {
  Object.defineProperty(HTMLElement.prototype, "offsetParent", {
    configurable: true,
    get(this: HTMLElement) {
      return visible && this.classList.contains("v-side-dock__strip") ? document.body : null;
    },
  });
};

afterEach(() => {
  if (original) Object.defineProperty(HTMLElement.prototype, "offsetParent", original);
});

describe("VSideDock", () => {
  describe("collapsed strip", () => {
    it("shows the title and the default icon", () => {
      const w = dock();
      expect(strip(w).find(".v-side-dock__label").text()).toBe("Notes");
      expect(w.findComponent({ name: "VIcon" }).props("icon")).toBe("lucide:panel-right");
    });

    it("takes a custom icon", () => {
      const w = dock({ icon: "lucide:message-square" });
      expect(w.findComponent({ name: "VIcon" }).props("icon")).toBe("lucide:message-square");
    });

    it("names itself from the title alone when there is nothing else", () => {
      expect(strip(dock()).attributes("aria-label")).toBe("Notes");
    });

    it("adds the badge and the indicator label to its name", () => {
      const w = dock({ badge: 3, indicator: "warning", indicatorLabel: "Unsaved changes" });
      expect(strip(w).attributes("aria-label")).toBe("Notes, 3, Unsaved changes");
    });

    it("is a disclosure for the panel", () => {
      const w = dock();
      const controls = strip(w).attributes("aria-controls");
      expect(strip(w).attributes("aria-expanded")).toBe("false");
      expect(controls).toBeTruthy();
      expect(strip(w).attributes("type")).toBe("button");
    });

    it("emits update:open with true when clicked", async () => {
      const w = dock();
      await strip(w).trigger("click");
      expect(w.emitted("update:open")?.[0]).toEqual([true]);
    });

    it("hides while the panel is open", async () => {
      const w = dock({ open: true });
      await nextTick();
      expect(isShown(strip(w))).toBe(false);
    });
  });

  describe("badge", () => {
    it.each([0, null, ""])("hides for %j", (badge) => {
      expect(dock({ badge }).find(".v-side-dock__badge").exists()).toBe(false);
    });

    it("shows a small number as it is", () => {
      expect(dock({ badge: 7 }).find(".v-side-dock__badge").text()).toBe("7");
    });

    it("keeps 99 and reads 99+ above it", () => {
      expect(dock({ badge: 99 }).find(".v-side-dock__badge").text()).toBe("99");
      expect(dock({ badge: 140 }).find(".v-side-dock__badge").text()).toBe("99+");
    });

    it("shows a string badge verbatim", () => {
      expect(dock({ badge: "new" }).find(".v-side-dock__badge").text()).toBe("new");
    });

    it("is hidden from assistive tech, which reads it from the strip's name", () => {
      expect(dock({ badge: 2 }).find(".v-side-dock__badge").attributes("aria-hidden")).toBe("true");
    });
  });

  describe("indicator", () => {
    it("is absent by default", () => {
      expect(dock().find(".v-side-dock__dot").exists()).toBe(false);
    });

    it.each(["warning", "error", "info", "success"] as const)("draws the %s tone", (indicator) => {
      const dot = dock({ indicator }).find(".v-side-dock__dot");
      expect(dot.classes()).toContain(`v-side-dock__dot--${indicator}`);
      expect(dot.attributes("aria-hidden")).toBe("true");
    });

    it("is independent of the badge", () => {
      const w = dock({ indicator: "error", badge: 0 });
      expect(w.find(".v-side-dock__dot").exists()).toBe(true);
      expect(w.find(".v-side-dock__badge").exists()).toBe(false);
    });

    it("leaves the indicator label out of the name when there is no indicator", () => {
      expect(strip(dock({ indicatorLabel: "Unsaved" })).attributes("aria-label")).toBe("Notes");
    });
  });

  describe("v-model:open", () => {
    it("is closed by default and renders no panel", () => {
      expect(panel(dock()).exists()).toBe(false);
    });

    it("opens from its own strip click", async () => {
      const w = controlled();
      await strip(w).trigger("click");
      expect(isShown(panel(w))).toBe(true);
      expect(w.find(".body").exists()).toBe(true);
    });

    it("opens when the parent sets the model", async () => {
      const w = controlled();
      await w.find(".opener").trigger("click");
      expect(isShown(panel(w))).toBe(true);
    });

    it("closes when the parent sets the model to false", async () => {
      const w = controlled(true);
      (w.vm as unknown as { open: boolean }).open = false;
      await nextTick();
      expect(panel(w).exists()).toBe(false);
      expect(isShown(strip(w))).toBe(true);
    });

    it("closes from the close button and writes the model back", async () => {
      const w = controlled(true);
      await w.find(".v-side-dock__close").trigger("click");
      expect((w.vm as unknown as { open: boolean }).open).toBe(false);
      expect(panel(w).exists()).toBe(false);
    });
  });

  describe("panel", () => {
    it("is a region labelled by the title, with the strip's controlled id", async () => {
      const w = controlled(true);
      await nextTick();
      expect(panel(w).attributes("role")).toBe("region");
      expect(panel(w).attributes("aria-label")).toBe("Notes");
      expect(panel(w).attributes("id")).toBe(strip(w).attributes("aria-controls"));
    });

    it("heads the panel with the title", () => {
      const w = controlled(true);
      expect(w.find(".v-side-dock__title").text()).toBe("Notes");
    });

    it("labels the close button Close <title> by default", () => {
      const w = controlled(true);
      expect(w.find(".v-side-dock__close").attributes("aria-label")).toBe("Close Notes");
    });

    it("takes a custom close label", () => {
      const w = controlled(true, { closeLabel: "Hide notes" });
      expect(w.find(".v-side-dock__close").attributes("aria-label")).toBe("Hide notes");
    });

    it("renders the header-actions slot beside the close button", () => {
      const w = dock({ open: true }, { "header-actions": "<button class='pin'>Pin</button>" });
      expect(w.find(".v-side-dock__actions .pin").exists()).toBe(true);
    });

    it("renders no footer element when no footer slot is passed", () => {
      const w = dock({ open: true });
      expect(w.find(".v-side-dock__footer").exists()).toBe(false);
    });

    it("renders the footer slot when it is passed", () => {
      const w = dock({ open: true }, { footer: "<button class='save'>Save</button>" });
      expect(w.find(".v-side-dock__footer .save").exists()).toBe(true);
    });

    it("hands the width to CSS as custom properties, with defaults", () => {
      const style = (dock().element as HTMLElement).style;
      expect(style.getPropertyValue("--v-side-dock-min")).toBe("300px");
      expect(style.getPropertyValue("--v-side-dock-ratio")).toBe("22%");
      expect(style.getPropertyValue("--v-side-dock-max")).toBe("440px");
    });

    it("takes a custom width, part by part", () => {
      const style = (dock({ width: { min: "240px", max: "600px" } }).element as HTMLElement).style;
      expect(style.getPropertyValue("--v-side-dock-min")).toBe("240px");
      expect(style.getPropertyValue("--v-side-dock-ratio")).toBe("22%");
      expect(style.getPropertyValue("--v-side-dock-max")).toBe("600px");
    });

    it("marks the root open for the column width", async () => {
      const w = controlled();
      expect(w.find(".v-side-dock").classes()).not.toContain("v-side-dock--open");
      await strip(w).trigger("click");
      expect(w.find(".v-side-dock").classes()).toContain("v-side-dock--open");
    });
  });

  describe("content mounting", () => {
    const FORM = "<input class='field' />";

    it("unmounts the body when closed by default", async () => {
      const w = controlled(true, {}, FORM);
      await w.find(".v-side-dock__close").trigger("click");
      expect(w.find(".field").exists()).toBe(false);
    });

    it("keeps the body mounted, and an edit with it, with keepMounted", async () => {
      const w = controlled(true, { keepMounted: true }, FORM);
      await w.find(".field").setValue("draft");

      await w.find(".v-side-dock__close").trigger("click");
      expect(w.find(".field").exists()).toBe(true);
      expect(isShown(panel(w))).toBe(false);

      await strip(w).trigger("click");
      expect(isShown(panel(w))).toBe(true);
      expect((w.find(".field").element as HTMLInputElement).value).toBe("draft");
    });

    it("mounts a keepMounted body before the first open, hidden", () => {
      const w = controlled(false, { keepMounted: true }, FORM);
      expect(w.find(".field").exists()).toBe(true);
      expect(isShown(panel(w))).toBe(false);
    });
  });

  describe("focus and keyboard", () => {
    it("moves focus to the panel on open", async () => {
      stripVisible(true);
      const w = controlled();
      (strip(w).element as HTMLElement).focus();
      await strip(w).trigger("click");
      await flushPromises();
      expect(document.activeElement).toBe(panel(w).element);
    });

    it("closes on Escape inside the panel and returns focus to the strip", async () => {
      stripVisible(true);
      const w = controlled();
      await strip(w).trigger("click");
      await flushPromises();

      await panel(w).trigger("keydown", { key: "Escape" });
      await flushPromises();

      expect((w.vm as unknown as { open: boolean }).open).toBe(false);
      expect(document.activeElement).toBe(strip(w).element);
    });

    it("returns focus to the strip after the close button too", async () => {
      stripVisible(true);
      const w = controlled(true);
      await flushPromises();
      await w.find(".v-side-dock__close").trigger("click");
      await flushPromises();
      expect(document.activeElement).toBe(strip(w).element);
    });

    it("returns focus to the opener when the strip is hidden (phones)", async () => {
      stripVisible(false);
      const w = controlled();
      const opener = w.find(".opener");
      (opener.element as HTMLElement).focus();
      await opener.trigger("click");
      await flushPromises();
      expect(document.activeElement).toBe(panel(w).element);

      await panel(w).trigger("keydown", { key: "Escape" });
      await flushPromises();
      expect(document.activeElement).toBe(opener.element);
    });

    it("does not trap Tab inside the panel", async () => {
      const w = controlled(true);
      await flushPromises();
      const event = new KeyboardEvent("keydown", { key: "Tab", cancelable: true, bubbles: true });
      panel(w).element.dispatchEvent(event);
      expect(event.defaultPrevented).toBe(false);
      expect((w.vm as unknown as { open: boolean }).open).toBe(true);
    });

    it("ignores other keys", async () => {
      const w = controlled(true);
      await panel(w).trigger("keydown", { key: "Enter" });
      expect((w.vm as unknown as { open: boolean }).open).toBe(true);
    });
  });
});
