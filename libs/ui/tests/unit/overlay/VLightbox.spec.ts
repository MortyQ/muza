import { nextTick } from "vue";

import { mount } from "@vue/test-utils";
import { beforeEach, describe, expect, it } from "vitest";

import VLightbox from "../../../src/components/overlay/VLightbox.vue";
import { useModalRegisterer } from "../../../src/composables/useModalRegister";

beforeEach(() => {
  useModalRegisterer().modals.value.clear();
});

const lightbox = (props: Record<string, unknown> = {}, slots: Record<string, string> = {}) =>
  mount(VLightbox, {
    props: { src: "/full.jpg", open: true, title: "Cat", ...props },
    slots,
    attachTo: document.body,
  });

type Wrapper = ReturnType<typeof lightbox>;

const dialog = (w: Wrapper) => w.find("[role=dialog]");

const zIndexOf = (w: Wrapper): number =>
  Number(/--v-lightbox-z:\s*(\d+)/.exec(dialog(w).attributes("style") ?? "")?.[1]);

describe("VLightbox", () => {
  describe("visibility", () => {
    it("renders nothing while closed", () => {
      expect(dialog(lightbox({ open: false })).exists()).toBe(false);
    });

    it("renders nothing while src is null", () => {
      expect(dialog(lightbox({ src: null })).exists()).toBe(false);
    });

    it("renders a modal dialog named by the title when open", () => {
      const d = dialog(lightbox());
      expect(d.attributes("aria-modal")).toBe("true");
      expect(d.attributes("aria-label")).toBe("Cat");
    });

    it("names the dialog after the kind when there is no title", () => {
      expect(dialog(lightbox({ title: "" })).attributes("aria-label")).toBe("Image preview");
      expect(dialog(lightbox({ title: "", kind: "video" })).attributes("aria-label")).toBe("Video preview");
    });
  });

  describe("media", () => {
    it("renders the image with alt text, falling back to the title", () => {
      const w = lightbox({ alt: "A cat" });
      expect(w.find("img").attributes("src")).toBe("/full.jpg");
      expect(w.find("img").attributes("alt")).toBe("A cat");
      expect(lightbox().find("img").attributes("alt")).toBe("Cat");
    });

    it("renders a video with controls and the poster for kind=video", () => {
      const w = lightbox({ kind: "video", poster: "/poster.jpg" });
      const video = w.find("video");
      expect(video.attributes("poster")).toBe("/poster.jpg");
      expect(video.attributes("controls")).toBeDefined();
      expect(w.find("img").exists()).toBe(false);
    });

    it("shows a loader until the image loads", async () => {
      const w = lightbox();
      expect(w.find(".v-lightbox__loader").exists()).toBe(true);

      await w.find("img").trigger("load");
      expect(w.find(".v-lightbox__loader").exists()).toBe(false);
    });

    it("shows a message instead of the image when it fails to load", async () => {
      const w = lightbox();
      await w.find("img").trigger("error");

      expect(w.find(".v-lightbox__error").text()).toContain("This image can't be shown here.");
      expect(w.find("img").exists()).toBe(false);
      expect(w.find(".v-lightbox__loader").exists()).toBe(false);
    });

    it("shows the video message when a video fails", async () => {
      const w = lightbox({ kind: "video" });
      await w.find("video").trigger("error");

      expect(w.find(".v-lightbox__error").text()).toContain("This video can't be played here.");
    });

    it("starts fresh for a new src", async () => {
      const w = lightbox();
      await w.find("img").trigger("error");
      await w.setProps({ src: "/other.jpg" });

      expect(w.find("img").attributes("src")).toBe("/other.jpg");
      expect(w.find(".v-lightbox__loader").exists()).toBe(true);
    });

    it("renders the caption only with a title", () => {
      expect(lightbox().find(".v-lightbox__caption").text()).toBe("Cat");
      expect(lightbox({ title: "" }).find(".v-lightbox__caption").exists()).toBe(false);
    });
  });

  describe("closing", () => {
    it("emits update:open=false from the close button", async () => {
      const w = lightbox();
      await w.find("[aria-label='Close preview']").trigger("click");
      expect(w.emitted("update:open")?.[0]).toEqual([false]);
    });

    it("closes on a backdrop click but not on a click on the media", async () => {
      const w = lightbox();
      await w.find("img").trigger("click");
      await w.find(".v-lightbox__content").trigger("click");
      expect(w.emitted("update:open")).toBeUndefined();

      await dialog(w).trigger("click");
      expect(w.emitted("update:open")?.[0]).toEqual([false]);
    });

    it("closes on Escape while open", async () => {
      const w = lightbox({ open: false });
      await w.setProps({ open: true });

      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      expect(w.emitted("update:open")?.[0]).toEqual([false]);
    });

    it("stops listening for Escape once closed", async () => {
      const w = lightbox({ open: false });
      await w.setProps({ open: true });
      await w.setProps({ open: false });

      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      expect(w.emitted("update:open")).toBeUndefined();
    });

    it("stops listening for Escape once unmounted", () => {
      const w = lightbox();
      const emitted = w.emitted();
      w.unmount();

      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      expect(emitted["update:open"]).toBeUndefined();
    });
  });

  describe("focus", () => {
    it("moves focus into the dialog when it opens", async () => {
      const w = lightbox({ open: false });
      await w.setProps({ open: true });
      await nextTick();
      expect(document.activeElement).toBe(dialog(w).element);
    });

    it("keeps Tab inside: from the last button it wraps to the first", async () => {
      const w = lightbox({}, { actions: "<button class='dl'>Download</button>" });
      await nextTick();
      const close = w.find(".v-lightbox__close").element as HTMLElement;
      close.focus();

      await dialog(w).trigger("keydown", { key: "Tab" });
      expect(document.activeElement).toBe(w.find(".dl").element);
    });

    it("returns focus to the opener when it closes", async () => {
      const opener = document.createElement("button");
      document.body.appendChild(opener);
      opener.focus();

      const w = lightbox({ open: false });
      await w.setProps({ open: true });
      await nextTick();
      expect(document.activeElement).not.toBe(opener);

      await w.setProps({ open: false });
      expect(document.activeElement).toBe(opener);
    });
  });

  describe("stacking", () => {
    it("renders above a modal that is already open", () => {
      const registry = useModalRegisterer();
      registry.open("details");

      expect(zIndexOf(lightbox())).toBeGreaterThan(registry.getZIndex.value("details"));
    });

    it("leaves the registry when it closes", async () => {
      const w = lightbox();
      expect(useModalRegisterer().openModals.value).toHaveLength(1);

      await w.setProps({ open: false });
      expect(useModalRegisterer().openModals.value).toHaveLength(0);
    });
  });

  describe("actions slot", () => {
    it("renders the action column only when the slot is given", () => {
      expect(lightbox().find(".v-lightbox__actions").exists()).toBe(false);

      const w = lightbox({}, { actions: "<button class='dl'>Download</button>" });
      expect(w.find(".v-lightbox__actions .dl").text()).toBe("Download");
    });
  });
});
