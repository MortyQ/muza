import { nextTick } from "vue";

import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  PAGE_LOADER_LOOP_MS,
  resetPageLoaderPresence,
} from "../../../src/components/feedback/VPageLoader.utils";
import VPageLoader from "../../../src/components/feedback/VPageLoader.vue";

const loader = (props: Record<string, unknown> = {}) => mount(VPageLoader, { props });

// The handover state is a module singleton shared by every instance (design Decision 10), so it
// is reset before each case (testing.md trap 8).
describe("VPageLoader", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    resetPageLoaderPresence();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("text", () => {
    it("shows a neutral default title", () => {
      expect(loader().find(".v-page-loader__title").text()).toBe("Loading");
    });

    it("shows the eyebrow, title and description when given", () => {
      const wrapper = loader({
        eyebrow: "Insights",
        title: "Signing you in",
        description: "Checking access.",
      });

      expect(wrapper.find(".v-page-loader__eyebrow").text()).toBe("Insights");
      expect(wrapper.find(".v-page-loader__title").text()).toBe("Signing you in");
      expect(wrapper.find(".v-page-loader__description").text()).toBe("Checking access.");
    });

    it("renders no eyebrow or description when not given", () => {
      const wrapper = loader({ title: "Loading your filters" });

      expect(wrapper.find(".v-page-loader__eyebrow").exists()).toBe(false);
      expect(wrapper.find(".v-page-loader__description").exists()).toBe(false);
    });

    it("replaces a changed title in place, as a new keyed element", async () => {
      const wrapper = loader({ title: "Signing you in" });
      const before = wrapper.find(".v-page-loader__title").element;

      await wrapper.setProps({ title: "Loading your filters" });

      const titles = wrapper.findAll(".v-page-loader__title");
      expect(titles).toHaveLength(1);
      expect(titles[0]?.text()).toBe("Loading your filters");
      // A new element is what replays the crossfade; a patched text node would just jump.
      expect(titles[0]?.element).not.toBe(before);
    });
  });

  describe("accessibility", () => {
    it("is a polite status region", () => {
      const wrapper = loader();

      expect(wrapper.attributes("role")).toBe("status");
      expect(wrapper.attributes("aria-live")).toBe("polite");
    });

    it("hides the small page and the glow from assistive technology", () => {
      const wrapper = loader();

      expect(wrapper.find(".v-page-loader__page").attributes("aria-hidden")).toBe("true");
      expect(wrapper.find(".v-page-loader__glow").attributes("aria-hidden")).toBe("true");
    });

    it("announces only the title", () => {
      const wrapper = loader({
        eyebrow: "Insights",
        title: "Signing you in",
        description: "Checking access.",
      });
      const readable = wrapper.findAll(".v-page-loader__text > *")
        .filter(el => el.attributes("aria-hidden") !== "true");

      expect(readable.map(el => el.text())).toEqual(["Signing you in"]);
    });
  });

  describe("placement", () => {
    it("fills its box by default", () => {
      expect(loader().classes()).toContain("v-page-loader--fill");
    });

    it("covers the window when asked", () => {
      expect(loader({ placement: "window" }).classes()).toContain("v-page-loader--window");
    });
  });

  describe("show delay", () => {
    it("holds for 150ms by default, then shows", async () => {
      const wrapper = loader();

      expect(wrapper.attributes("data-state")).toBe("holding");
      await vi.advanceTimersByTimeAsync(149);
      expect(wrapper.attributes("data-state")).toBe("holding");
      await vi.advanceTimersByTimeAsync(1);
      expect(wrapper.attributes("data-state")).toBe("shown");
    });

    it("honours a custom delay", async () => {
      const wrapper = loader({ delay: 400 });

      await vi.advanceTimersByTimeAsync(399);
      expect(wrapper.attributes("data-state")).toBe("holding");
      await vi.advanceTimersByTimeAsync(1);
      expect(wrapper.attributes("data-state")).toBe("shown");
    });

    it("never shows when unmounted within the delay, and leaves no timer behind", async () => {
      const wrapper = loader();

      await vi.advanceTimersByTimeAsync(100);
      wrapper.unmount();
      expect(vi.getTimerCount()).toBe(0);
      await vi.advanceTimersByTimeAsync(200);

      // A fast wait leaves no trace: the next loader still holds.
      expect(loader().attributes("data-state")).toBe("holding");
    });

    it("shows at once when another loader is visible", async () => {
      const first = loader();
      await vi.advanceTimersByTimeAsync(150);

      const second = loader();
      await nextTick();

      expect(second.attributes("data-state")).toBe("shown");
      first.unmount();
    });

    it("shows at once right after a visible loader left", async () => {
      const first = loader();
      await vi.advanceTimersByTimeAsync(150);
      first.unmount();
      await vi.advanceTimersByTimeAsync(100);

      const second = loader();
      await nextTick();

      expect(second.attributes("data-state")).toBe("shown");
    });

    it("holds again once the hand-over window has passed", async () => {
      const first = loader();
      await vi.advanceTimersByTimeAsync(150);
      first.unmount();
      await vi.advanceTimersByTimeAsync(300);

      expect(loader().attributes("data-state")).toBe("holding");
    });
  });

  describe("phase", () => {
    it("starts its loop at a shared negative offset", () => {
      expect(loader().attributes("style")).toMatch(/--v-page-loader-offset:\s*-?\d/);
    });

    it("gives a loader mounted later the same frame of the loop", async () => {
      const offset = (style: string | undefined): number =>
        Number(style?.match(/--v-page-loader-offset:\s*(-?[\d.]+)ms/)?.[1]);
      const first = offset(loader().attributes("style"));

      await vi.advanceTimersByTimeAsync(1000);
      const second = offset(loader().attributes("style"));

      // One second later the second loader starts one second further into the loop.
      const drift = ((first - second) % PAGE_LOADER_LOOP_MS + PAGE_LOADER_LOOP_MS)
        % PAGE_LOADER_LOOP_MS;
      expect(drift).toBeCloseTo(1000, 0);
    });
  });
});
