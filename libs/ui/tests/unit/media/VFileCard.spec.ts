import { nextTick } from "vue";

import { flushPromises, mount } from "@vue/test-utils";
import { beforeEach, describe, expect, it, vi } from "vitest";

const toast = vi.hoisted(() => ({ success: vi.fn(), error: vi.fn() }));

vi.mock("vue-sonner", () => ({ toast }));

import VFileCard from "../../../src/components/media/VFileCard.vue";
import { useModalRegisterer } from "../../../src/composables/useModalRegister";

const card = (props: Record<string, unknown> = {}, slots: Record<string, string> = {}) =>
  mount(VFileCard, {
    props: { name: "Report.pdf", ...props },
    slots,
    attachTo: document.body,
  });

type Wrapper = ReturnType<typeof card>;

const image = { kind: "image", previewUrl: "/full.jpg", thumbnailUrl: "/thumb.jpg", name: "Cat" };
const video = { kind: "video", previewUrl: "/v.mp4", thumbnailUrl: "/poster.jpg", name: "Clip" };

const thumbButton = (w: Wrapper) => w.find(".v-file-card__open");
const overlayLabels = (w: Wrapper) => w.findAll(".v-file-card__action").map(b => b.attributes("aria-label"));
const lightbox = (w: Wrapper) => w.find(".v-lightbox");

const openMenu = async (w: Wrapper) => {
  await w.find("button.v-action-menu__trigger").trigger("click");
  await nextTick();
  return w.findAll("[role=menuitem]");
};

const INTERACTIVE = "button, a[href], input, select, textarea, [role=checkbox], [tabindex]:not([tabindex='-1'])";

describe("VFileCard", () => {
  beforeEach(() => {
    useModalRegisterer().modals.value.clear();
    toast.success.mockClear();
    toast.error.mockClear();
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
    });
  });

  describe("footer", () => {
    it("shows the name, the formatted size and the uppercase extension", () => {
      const w = card({ size: 2048 });
      expect(w.find(".v-file-card__name").text()).toBe("Report.pdf");
      expect(w.find(".v-file-card__meta").text()).toContain("PDF");
      expect(w.find(".v-file-card__meta").text()).toContain("2");
    });

    it("takes the extension from `filename` when given", () => {
      expect(card({ name: "Q3 report", filename: "q3.xlsx" }).find(".v-file-card__meta").text()).toBe("XLSX");
    });

    it("omits the size when it is missing", () => {
      expect(card().findAll(".v-file-card__meta span:not(.v-file-card__meta-dot)")).toHaveLength(1);
    });
  });

  describe("thumbnail", () => {
    it("shows the full image with the name as alt text for an image", () => {
      const w = card(image);
      expect(w.find("img.v-file-card__img").attributes("src")).toBe("/full.jpg");
      expect(w.find("img.v-file-card__img").attributes("alt")).toBe("Cat");
    });

    it("falls back to the type icon when the image fails to load", async () => {
      const w = card(image);
      await w.find("img.v-file-card__img").trigger("error");

      expect(w.find("img.v-file-card__img").exists()).toBe(false);
      expect(w.find(".v-file-card__placeholder").exists()).toBe(true);
    });

    it("tracks the failure per URL, so a new preview is tried again", async () => {
      const w = card(image);
      await w.find("img.v-file-card__img").trigger("error");
      await w.setProps({ previewUrl: "/other.jpg" });

      expect(w.find("img.v-file-card__img").attributes("src")).toBe("/other.jpg");
    });

    it("shows the poster for a video, and the type icon when the poster fails", async () => {
      const w = card(video);
      expect(w.find("img.v-file-card__poster").attributes("src")).toBe("/poster.jpg");

      await w.find("img.v-file-card__poster").trigger("error");
      expect(w.find(".v-file-card__placeholder").exists()).toBe(true);
    });

    it("shows the type icon placeholder for a document", () => {
      expect(card().find(".v-file-card__placeholder").exists()).toBe(true);
    });

    it("shows the type chip, the lock mark and the loading state only when asked", () => {
      const plain = card();
      expect(plain.find(".v-file-card__chip").exists()).toBe(false);
      expect(plain.find(".v-file-card__private").exists()).toBe(false);
      expect(plain.find(".v-file-card__loading").exists()).toBe(false);
      expect(plain.attributes("aria-busy")).toBe("false");

      const full = card({ typeLabel: "Brand kit", private: true, loading: true });
      expect(full.find(".v-file-card__chip").text()).toBe("Brand kit");
      expect(full.find(".v-file-card__private").attributes("aria-label")).toBe("Private");
      expect(full.find(".v-file-card__loading").exists()).toBe(true);
      expect(full.attributes("aria-busy")).toBe("true");
    });
  });

  describe("opening", () => {
    it("emits open from a document's thumbnail, and opens no lightbox", async () => {
      const w = card();
      expect(thumbButton(w).attributes("aria-label")).toBe("Open Report.pdf");

      await thumbButton(w).trigger("click");
      expect(w.emitted("open")).toHaveLength(1);
      expect(lightbox(w).exists()).toBe(false);
    });

    it("opens the lightbox instead of emitting open for an expandable image", async () => {
      const w = card(image);
      expect(thumbButton(w).attributes("aria-label")).toBe("View Cat full size");
      expect(lightbox(w).exists()).toBe(false);

      await thumbButton(w).trigger("click");
      expect(lightbox(w).exists()).toBe(true);
      expect(w.emitted("open")).toBeUndefined();
    });

    it("emits open for an image when expandable is off", async () => {
      const w = card({ ...image, expandable: false });
      await thumbButton(w).trigger("click");

      expect(w.emitted("open")).toHaveLength(1);
      expect(lightbox(w).exists()).toBe(false);
    });
  });

  describe("selection", () => {
    it("renders no checkbox unless selectable", () => {
      expect(card().find("[role=checkbox]").exists()).toBe(false);
    });

    it("reflects the selected state and emits toggle-select", async () => {
      const w = card({ selectable: true });
      const box = w.find("[role=checkbox]");
      expect(box.attributes("aria-checked")).toBe("false");
      expect(box.attributes("aria-label")).toBe("Select Report.pdf");

      await box.trigger("click");
      expect(w.emitted("toggle-select")).toHaveLength(1);

      await w.setProps({ selected: true });
      expect(w.find("[role=checkbox]").attributes("aria-checked")).toBe("true");
      expect(w.find("[role=checkbox]").attributes("aria-label")).toBe("Deselect Report.pdf");
      expect(w.classes()).toContain("v-file-card--selected");
    });
  });

  describe("actions", () => {
    const make = () => {
      const onDownload = vi.fn();
      const onEdit = vi.fn();
      const onDelete = vi.fn();
      const actions = [
        { id: "delete", label: "Delete", icon: "lucide:trash", variant: "danger", onSelect: onDelete },
        { id: "download", label: "Download", icon: "lucide:download", overlay: true, lightbox: true, onSelect: onDownload },
        { id: "edit", label: "Edit", icon: "lucide:pencil", lightbox: true, closesLightbox: true, menu: false, onSelect: onEdit },
      ];
      return { actions, onDownload, onEdit, onDelete };
    };

    it("shows overlay actions as icon buttons that run onSelect", async () => {
      const { actions, onDownload } = make();
      const w = card({ actions });
      expect(overlayLabels(w)).toEqual(["Download"]);

      await w.find(".v-file-card__action").trigger("click");
      expect(onDownload).toHaveBeenCalledTimes(1);
    });

    it("lists menu actions with the destructive one last and honours menu: false", async () => {
      const { actions, onDelete } = make();
      const w = card({ actions });
      const items = await openMenu(w);

      expect(items.map(i => i.text())).toEqual(["Download", "Delete"]);

      await items[1]?.trigger("click");
      expect(onDelete).toHaveBeenCalledTimes(1);
    });

    it("renders no built-in menu without menu actions, and lets the menu slot replace it", () => {
      expect(card().find("button.v-action-menu__trigger").exists()).toBe(false);

      const w = card({ actions: make().actions }, { menu: "<button class='custom'>x</button>" });
      expect(w.find("button.v-action-menu__trigger").exists()).toBe(false);
      expect(w.find(".custom").exists()).toBe(true);
    });

    it("shows lightbox actions in the lightbox, and closesLightbox closes it before onSelect", async () => {
      const { actions, onEdit, onDownload } = make();
      const w = card({ ...image, actions });
      await thumbButton(w).trigger("click");

      const buttons = w.findAll(".v-lightbox__actions button");
      expect(buttons.map(b => b.attributes("aria-label"))).toEqual(["Download", "Edit"]);

      await buttons[0]?.trigger("click");
      expect(onDownload).toHaveBeenCalledTimes(1);
      expect(lightbox(w).exists()).toBe(true);

      await buttons[1]?.trigger("click");
      expect(onEdit).toHaveBeenCalledTimes(1);
      expect(lightbox(w).exists()).toBe(false);
    });
  });

  describe("built-in actions", () => {
    it("adds 'View full size' for an expandable image and 'Play video' for a video, first", () => {
      expect(overlayLabels(card(image))).toEqual(["View full size"]);
      expect(overlayLabels(card(video))).toEqual(["Play video"]);

      const custom = { id: "dl", label: "Download", icon: "lucide:download", overlay: true, onSelect: vi.fn() };
      expect(overlayLabels(card({ ...image, actions: [custom], linkUrl: "/l" })))
        .toEqual(["View full size", "Download", "Copy link"]);
    });

    it("opens the lightbox from 'View full size'", async () => {
      const w = card(image);
      await w.find(".v-file-card__action").trigger("click");
      expect(lightbox(w).exists()).toBe(true);
    });

    it("adds none for a document or a non-expandable image", () => {
      expect(overlayLabels(card())).toEqual([]);
      expect(overlayLabels(card({ ...image, expandable: false }))).toEqual([]);
    });

    it("adds 'Copy link', which writes the url to the clipboard and confirms with a toast", async () => {
      const w = card({ linkUrl: "https://example.com/f" });
      expect(overlayLabels(w)).toEqual(["Copy link"]);

      await w.find(".v-file-card__action").trigger("click");
      await flushPromises();
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith("https://example.com/f");
      expect(toast.success).toHaveBeenCalledWith("Link copied to clipboard", expect.anything());
    });

    it("says so when the clipboard refuses", async () => {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: { writeText: vi.fn().mockRejectedValue(new Error("denied")) },
      });
      const w = card({ linkUrl: "https://example.com/f" });
      await w.find(".v-file-card__action").trigger("click");
      await flushPromises();

      expect(toast.success).not.toHaveBeenCalled();
      expect(toast.error).toHaveBeenCalled();
    });
  });

  describe("structure", () => {
    it("nests no interactive element inside another", () => {
      const w = card({ ...image, selectable: true, private: true, linkUrl: "/l", actions: [
        { id: "dl", label: "Download", icon: "lucide:download", overlay: true, onSelect: vi.fn() },
      ] });
      const nested = w.findAll(INTERACTIVE)
        .filter(node => node.element.parentElement?.closest(INTERACTIVE));
      expect(nested.map(n => n.html())).toEqual([]);
    });

    it("keeps the overlay actions in the tab order", () => {
      const w = card({ linkUrl: "/l" });
      const action = w.find(".v-file-card__action");
      expect(action.element.tagName).toBe("BUTTON");
      expect(action.attributes("tabindex")).toBeUndefined();
    });
  });
});
