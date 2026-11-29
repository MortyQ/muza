import { defineComponent, h } from "vue";

import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import VCopyButton from "../../../src/components/base/VCopyButton.vue";
import VIcon from "../../../src/components/base/VIcon.vue";
import VTooltip from "../../../src/components/overlay/VTooltip.vue";

const stubs = { Icon: true };

interface CopyButtonProps {
  value: string
  label?: string
  size?: number
}

const button = (props: CopyButtonProps) =>
  mount(VCopyButton, { props, global: { stubs } });

describe("VCopyButton", () => {
  it("renders nothing when the clipboard API is unavailable", () => {
    // jsdom ships no navigator.clipboard — an unusable button is worse than none.
    expect(button({ value: "SKU-1" }).find("button").exists()).toBe(false);
  });

  /**
   * Same setup as VScrollPanel's copy button: `navigator.clipboard` and the
   * `clipboard-write` permission defined on the real navigator, because @vueuse
   * captures `window.navigator` at module-evaluation time.
   */
  describe("with clipboard support", () => {
    let writeText: ReturnType<typeof vi.fn>;

    beforeEach(() => {
      writeText = vi.fn(() => Promise.resolve());
      Object.defineProperty(window.navigator, "clipboard", {
        value: { writeText },
        configurable: true,
      });
      Object.defineProperty(window.navigator, "permissions", {
        value: {
          query: () => Promise.resolve(
            Object.assign(new EventTarget(), { state: "granted", onchange: null }),
          ),
        },
        configurable: true,
      });
    });

    afterEach(() => {
      Reflect.deleteProperty(window.navigator, "clipboard");
      Reflect.deleteProperty(window.navigator, "permissions");
    });

    /** Mount, then let the async permission query resolve before clicking. */
    const ready = async (props: CopyButtonProps) => {
      const w = button(props);
      await new Promise(resolve => setTimeout(resolve, 0));
      return w;
    };

    // Guards every case below against a vacuous pass: without the stubs the button never renders.
    it("renders the button once the clipboard is supported", async () => {
      const w = await ready({ value: "SKU-1" });
      expect(w.find("button.v-copy-button").exists()).toBe(true);
    });

    it("names the copy in its tooltip, then confirms it", async () => {
      const w = await ready({ value: "SKU-1", label: "SKU" });
      expect(w.findComponent(VTooltip).props("text")).toBe("Copy SKU");
      await w.find("button").trigger("click");
      await new Promise(resolve => setTimeout(resolve, 0));
      expect(w.findComponent(VTooltip).props("text")).toBe("Copied!");
      expect(w.find("button").classes()).toContain("v-copy-button--copied");
    });

    it("writes the value to the clipboard on click", async () => {
      const w = await ready({ value: "810029621137" });
      await w.find("button").trigger("click");
      expect(writeText).toHaveBeenCalledWith("810029621137");
    });

    it("copies the current value, not the one it was mounted with", async () => {
      const w = await ready({ value: "old" });
      await w.setProps({ value: "new" });
      await w.find("button").trigger("click");
      expect(writeText).toHaveBeenCalledWith("new");
    });

    it("swaps the copy icon for a check once copied", async () => {
      const w = await ready({ value: "SKU-1" });
      expect(w.findComponent(VIcon).props().icon).toBe("lucide:copy");
      await w.find("button").trigger("click");
      await new Promise(resolve => setTimeout(resolve, 0));
      expect(w.findComponent(VIcon).props().icon).toBe("lucide:check");
    });

    it("names what it copies in its aria-label", async () => {
      const w = await ready({ value: "SKU-1", label: "SKU" });
      expect(w.find("button").attributes("aria-label")).toBe("Copy SKU");
    });

    it("falls back to a generic label", async () => {
      const w = await ready({ value: "SKU-1" });
      expect(w.find("button").attributes("aria-label")).toBe("Copy value");
    });

    it("passes the icon size through", async () => {
      const w = await ready({ value: "SKU-1", size: 12 });
      expect(w.findComponent(VIcon).props().size).toBe(12);
    });

    it("stops the click, so a clickable parent row is not triggered", async () => {
      const onParentClick = vi.fn();
      const Parent = defineComponent({
        render: () => h("div", { onClick: onParentClick }, [h(VCopyButton, { value: "x" })]),
      });
      const w = mount(Parent, { global: { stubs } });
      await new Promise(resolve => setTimeout(resolve, 0));
      await w.find("button").trigger("click");
      expect(onParentClick).not.toHaveBeenCalled();
    });

    it("is a type=button, so it never submits an enclosing form", async () => {
      const w = await ready({ value: "SKU-1" });
      expect(w.find("button").attributes("type")).toBe("button");
    });
  });
});
