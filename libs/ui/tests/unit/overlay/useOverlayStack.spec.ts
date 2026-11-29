import { defineComponent, h, ref } from "vue";

import { mount } from "@vue/test-utils";
import { beforeEach, describe, expect, it } from "vitest";

import { useOverlayStack } from "../../../src/components/overlay/useOverlayStack";
import { useModalRegisterer } from "../../../src/composables/useModalRegister";

beforeEach(() => {
  useModalRegisterer().modals.value.clear();
});

const host = (initiallyOpen = false) => {
  const open = ref(initiallyOpen);
  let zIndex = (): number => 0;
  const w = mount(defineComponent({
    setup() {
      const stack = useOverlayStack(open);
      zIndex = () => stack.zIndex.value;
      return () => h("div");
    },
  }));
  return { open, w, zIndex: () => zIndex() };
};

describe("useOverlayStack", () => {
  it("is in the registry only while open", async () => {
    const { open, w } = host();
    const registry = useModalRegisterer();
    expect(registry.openModals.value).toHaveLength(0);

    open.value = true;
    await w.vm.$nextTick();
    expect(registry.openModals.value).toHaveLength(1);

    open.value = false;
    await w.vm.$nextTick();
    expect(registry.openModals.value).toHaveLength(0);
  });

  it("puts the overlay opened last on top, and says so in the registry", async () => {
    const first = host(true);
    const second = host(true);

    expect(second.zIndex()).toBeGreaterThan(first.zIndex());
    const top = Math.max(...useModalRegisterer().openModals.value.map(m => m.zIndex));
    expect(top).toBe(second.zIndex());
  });

  it("leaves the registry when its host unmounts", () => {
    const { w } = host(true);
    w.unmount();
    expect(useModalRegisterer().modals.value.size).toBe(0);
  });
});
