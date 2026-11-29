import { nextTick } from "vue";

import { mount } from "@vue/test-utils";
import { beforeEach, describe, expect, it } from "vitest";

import VUnsavedChangesModal from "../../../src/components/overlay/VUnsavedChangesModal.vue";
import { useModalRegisterer } from "../../../src/composables/useModalRegister";

beforeEach(() => {
  useModalRegisterer().modals.value.clear();
});

const modal = (props: Record<string, unknown> = {}, slots: Record<string, string> = {}) =>
  mount(VUnsavedChangesModal, { props: { open: true, ...props }, slots });

type Wrapper = ReturnType<typeof modal>;

const backdrop = (w: Wrapper) => w.find(".v-unsaved-changes__backdrop");

const allButtons = (w: Wrapper) => w.findAll(".v-unsaved-changes__backdrop button");

/** The close button is the first button in the dialog. */
const closeButton = (w: Wrapper) => allButtons(w)[0];

/** The two footer buttons, in DOM order: leave first, keep-editing second. */
const footerButtons = (w: Wrapper) => allButtons(w).slice(1);

const zIndexOf = (w: Wrapper): number =>
  Number(/--v-unsaved-changes-z:\s*(\d+)/.exec(backdrop(w).attributes("style") ?? "")?.[1]);

describe("VUnsavedChangesModal", () => {
  it("renders nothing while closed", () => {
    expect(backdrop(modal({ open: false })).exists()).toBe(false);
  });

  it("appears when opened", () => {
    expect(backdrop(modal()).exists()).toBe(true);
  });

  describe("copy", () => {
    it("uses its defaults", () => {
      const w = modal();
      expect(w.text()).toContain("Unsaved changes");
      expect(w.text()).toContain("Leaving now will discard your changes.");
      expect(w.text()).toContain("Keep editing");
      expect(w.text()).toContain("Discard & leave");
    });

    it("takes overrides", () => {
      const w = modal({
        title: "Hold on",
        description: "The draft is not saved.",
        confirmLabel: "Stay",
        leaveLabel: "Leave anyway",
      });
      expect(w.text()).toContain("Hold on");
      expect(w.text()).toContain("The draft is not saved.");
      expect(w.text()).toContain("Stay");
      expect(w.text()).toContain("Leave anyway");
    });

    it("lets the description slot carry markup the prop cannot", () => {
      const w = modal({ description: "Plain" }, { description: "<b class='rich'>Two files</b> are unsaved." });
      expect(w.find(".rich").exists()).toBe(true);
      expect(w.text()).not.toContain("Plain");
    });
  });

  describe("resolving", () => {
    it("emits confirm from the leave button", async () => {
      // `confirm` means "go through with leaving": the destructive path is wired to confirm.
      const w = modal();
      await footerButtons(w)[0]?.trigger("click");
      expect(w.emitted("confirm")).toHaveLength(1);
      expect(w.emitted("cancel")).toBeUndefined();
    });

    it("emits cancel from the keep-editing button", async () => {
      const w = modal();
      await footerButtons(w)[1]?.trigger("click");
      expect(w.emitted("cancel")).toHaveLength(1);
      expect(w.emitted("confirm")).toBeUndefined();
    });

    it("emits cancel from the close button", async () => {
      const w = modal();
      await closeButton(w)?.trigger("click");
      expect(w.emitted("cancel")).toHaveLength(1);
    });

    it("emits cancel on Escape", async () => {
      const w = modal();
      await backdrop(w).trigger("keydown.esc");
      expect(w.emitted("cancel")).toHaveLength(1);
    });

    it("emits cancel on a backdrop click", async () => {
      const w = modal();
      await backdrop(w).trigger("click");
      expect(w.emitted("cancel")).toHaveLength(1);
    });

    it("stays put when the click starts inside the card", async () => {
      // `@click.self` separates the two: without it every click in the card would discard work.
      const w = modal();
      await w.find(".v-unsaved-changes__card").trigger("click");
      expect(w.emitted("cancel")).toBeUndefined();
    });
  });

  describe("accessibility", () => {
    it("announces itself as a modal dialog labelled by its title", () => {
      const w = modal({ title: "Hold on" });
      expect(backdrop(w).attributes("role")).toBe("dialog");
      expect(backdrop(w).attributes("aria-modal")).toBe("true");
      expect(backdrop(w).attributes("aria-label")).toBe("Hold on");
    });

    it("is focusable, so focus can be moved into it", () => {
      expect(backdrop(modal()).attributes("tabindex")).toBe("-1");
    });

    it("labels the close button, which has no text", () => {
      expect(closeButton(modal())?.attributes("aria-label")).toBe("Cancel and keep editing");
    });

    it("takes focus when it opens", async () => {
      // `attachTo`: jsdom ignores focus() on a node that is not in the document.
      const w = mount(VUnsavedChangesModal, { props: { open: false }, attachTo: document.body });
      await w.setProps({ open: true });
      await nextTick();
      await nextTick();
      expect(document.activeElement).toBe(backdrop(w).element);
      w.unmount();
    });

    it("keeps Tab inside: from the last button it wraps to the first", async () => {
      const w = mount(VUnsavedChangesModal, { props: { open: true }, attachTo: document.body });
      // Let the open-time focus land on the dialog first, so it does not undo the focus below.
      await nextTick();
      const buttons = allButtons(w);
      const last = buttons[buttons.length - 1]?.element as HTMLElement;
      last.focus();

      await backdrop(w).trigger("keydown", { key: "Tab" });
      expect(document.activeElement).toBe(buttons[0]?.element);
      w.unmount();
    });

    it("hands focus back to the opener when it closes", async () => {
      const opener = document.createElement("button");
      document.body.appendChild(opener);
      opener.focus();

      const w = mount(VUnsavedChangesModal, { props: { open: false }, attachTo: document.body });
      await w.setProps({ open: true });
      await nextTick();
      expect(document.activeElement).not.toBe(opener);

      await w.setProps({ open: false });
      expect(document.activeElement).toBe(opener);
      w.unmount();
    });
  });

  describe("stacking", () => {
    it("takes its layer from the modal registry while open", () => {
      const w = modal();
      // The registry puts an open modal at 1010.
      expect(zIndexOf(w)).toBeGreaterThan(1010);
      expect(useModalRegisterer().openModals.value).toHaveLength(1);
    });

    it("sits above a modal that was already open", () => {
      const registry = useModalRegisterer();
      registry.open("editor");
      const w = modal();
      expect(zIndexOf(w)).toBeGreaterThan(registry.getZIndex.value("editor"));
    });

    it("can be given an explicit layer", () => {
      expect(zIndexOf(modal({ zIndex: 1100 }))).toBe(1100);
    });

    it("leaves the registry when it closes", async () => {
      const w = modal();
      await w.setProps({ open: false });
      expect(useModalRegisterer().openModals.value).toHaveLength(0);
    });
  });
});
