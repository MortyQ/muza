import { computed, defineComponent, h, ref, type Ref } from "vue";

import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import type { FilterPopoverGroup } from "../../../src/components/inputs/VFilterPopover.types";
import VFilterPopover from "../../../src/components/inputs/VFilterPopover.vue";

interface Filters {
  status: "active" | "inactive"
  sbu: string
  brand: string
  months: number[]
}

const GROUPS: FilterPopoverGroup<"status" | "sbu">[] = [
  {
    key: "status",
    title: "Status",
    defaultValue: "active",
    options: [{ label: "Active", value: "active" }, { label: "Inactive", value: "inactive" }],
  },
  {
    key: "sbu",
    title: "SBU type",
    defaultValue: "all",
    chipPrefix: "SBU ",
    options: [{ label: "All", value: "all" }, { label: "Star", value: "star" }],
  },
];

interface SlotProps {
  value: string | number
  update: (value: string | number) => void
}

const stubs = { Icon: true };

const initial = (): Filters => ({ status: "active", sbu: "all", brand: "b1", months: [1, 2] });

/**
 * Mounted through a host with a real v-model. `updates` records every emission: "writes only its
 * own key" is a claim about what was emitted, not about the end state. The popover content is
 * rendered inline (Teleport is stubbed in the unit setup) and opened through the trigger.
 */
const popover = (
  model: Ref<Filters> = ref(initial()),
  props: { label?: string } = {},
  slots: Record<string, (p: SlotProps) => unknown> = {},
) => {
  const updates: Filters[] = [];

  const Host = defineComponent({
    setup: () => () =>
      h(VFilterPopover<Filters>, {
        groups: GROUPS,
        ...props,
        modelValue: model.value,
        "onUpdate:modelValue": (value: Filters) => {
          updates.push(value);
          model.value = value;
        },
      }, slots),
  });

  return { wrapper: mount(Host, { global: { stubs } }), model, updates };
};

type Popover = ReturnType<typeof popover>["wrapper"];

const open = async (w: Popover) => {
  await w.find(".v-floating-trigger").trigger("click");
  await w.vm.$nextTick();
};
const isOpen = (w: Popover) => w.find(".v-floating-content").exists();
const groupsOf = (w: Popover) => w.findAll(".v-filter-popover__group");
const titles = (w: Popover) => w.findAll(".v-filter-popover__title").map(t => t.text());
const segment = (w: Popover, group: number, text: string) => {
  const found = groupsOf(w)[group]?.findAll("button").find(b => b.text().includes(text));
  if (!found) throw new Error(`no segment "${text}" in group ${group}`);
  return found;
};
const selected = (w: Popover, group: number) =>
  (groupsOf(w)[group]?.findAll("button") ?? [])
    .filter(b => b.attributes("aria-pressed") === "true")
    .map(b => b.text());
const chips = (w: Popover) => w.findAll(".v-chip").map(c => c.text());

describe("VFilterPopover", () => {
  describe("groups", () => {
    it("renders one titled group per entry, in config order", async () => {
      const { wrapper } = popover();

      await open(wrapper);

      expect(titles(wrapper)).toEqual(["Status", "SBU type"]);
    });

    it("shows the current value of the key as selected", async () => {
      const { wrapper } = popover(ref({ ...initial(), status: "inactive" }));

      await open(wrapper);

      expect(selected(wrapper, 0)).toEqual(["Inactive"]);
    });

    it("lets every group's segments wrap onto a new row", async () => {
      const { wrapper } = popover();

      await open(wrapper);

      for (const group of groupsOf(wrapper)) {
        expect(group.find(".v-segmented-control").classes()).toContain("v-segmented-control--wrap");
      }
    });
  });

  describe("value object and partial writes", () => {
    it("emits only the changed key for local state", async () => {
      const { wrapper, updates } = popover();

      await open(wrapper);
      await segment(wrapper, 1, "Star").trigger("click");

      expect(updates).toEqual([{ ...initial(), sbu: "star" }]);
    });

    it("keeps every other key of a larger store object", async () => {
      const store = ref(initial());
      const { wrapper, updates } = popover(store);

      await open(wrapper);
      await segment(wrapper, 0, "Inactive").trigger("click");

      expect(updates).toHaveLength(1);
      expect(updates[0]).toEqual({ status: "inactive", sbu: "all", brand: "b1", months: [1, 2] });
    });

    it("emits a new object and never mutates the bound one", async () => {
      const store = ref(initial());
      const before = store.value;
      const { wrapper, updates } = popover(store);

      await open(wrapper);
      await segment(wrapper, 1, "Star").trigger("click");

      expect(updates[0]).not.toBe(before);
      expect(before.sbu).toBe("all");
    });

    it("keeps showing the bound value when the owner declines the write", async () => {
      const state = ref(initial());
      // A guard: the setter drops the write.
      const guarded = computed<Filters>({ get: () => state.value, set: () => {} });
      // A writable computed is a Ref at runtime; its type differs only by the computed brand.
      const { wrapper, updates } = popover(guarded as unknown as Ref<Filters>);

      await open(wrapper);
      await segment(wrapper, 0, "Inactive").trigger("click");

      expect(updates).toHaveLength(1);
      expect(selected(wrapper, 0)).toEqual(["Active"]);
    });
  });

  describe("immediate apply", () => {
    it("emits at once and leaves the popover open", async () => {
      const { wrapper, updates } = popover();

      await open(wrapper);
      await segment(wrapper, 1, "Star").trigger("click");

      expect(updates).toHaveLength(1);
      expect(isOpen(wrapper)).toBe(true);
    });
  });

  describe("summary and count", () => {
    it("shows the chip labels joined and their count when two differ", () => {
      const { wrapper } = popover(ref({ ...initial(), status: "inactive", sbu: "star" }));

      expect(wrapper.find(".v-filter-popover__summary").text()).toBe("Inactive, SBU Star");
      expect(wrapper.find(".v-filter-popover__count").text()).toBe("2");
    });

    it("shows only the label when every group is at its default", () => {
      const { wrapper } = popover();

      expect(wrapper.find(".v-floating-trigger").text()).toBe("Filters");
      expect(wrapper.find(".v-filter-popover__summary").exists()).toBe(false);
      expect(wrapper.find(".v-filter-popover__count").exists()).toBe(false);
    });

    it("uses the given label", () => {
      const { wrapper } = popover(ref(initial()), { label: "More" });

      expect(wrapper.find(".v-floating-trigger").text()).toBe("More");
    });

    it("neither counts nor summarises a value that matches no option", () => {
      const { wrapper } = popover(ref({ ...initial(), sbu: "unknown" }));

      expect(wrapper.find(".v-filter-popover__summary").exists()).toBe(false);
      expect(wrapper.find(".v-filter-popover__count").exists()).toBe(false);
    });
  });

  // jsdom has no layout: these pin the structure the stylesheet relies on to let only the summary
  // shrink. The truncation itself is a browser contract (VFilterPopover.tokens.spec.ts).
  describe("trigger fits its content", () => {
    const applied = () => popover(ref({ ...initial(), status: "inactive", sbu: "star" })).wrapper;

    it("is a neutral button carrying the popover's trigger class", () => {
      const trigger = applied().find(".v-filter-popover__trigger");

      expect(trigger.element.tagName).toBe("BUTTON");
      expect(trigger.classes()).toContain("v-button--neutral");
    });

    it("keeps label, summary and count as separate elements, in that order", () => {
      const label = applied().find(".v-filter-popover__trigger .v-button__label");
      const parts = label.findAll(":scope > span").map(span => span.classes()[0]);

      expect(parts).toEqual([
        "v-filter-popover__label",
        "v-filter-popover__summary",
        "v-filter-popover__count",
      ]);
      expect(label.find(".v-filter-popover__label").text()).toBe("Filters");
    });
  });

  describe("chips", () => {
    it("lists the applied choices and resets one to its default on close", async () => {
      const { wrapper, updates } = popover(ref({ ...initial(), status: "inactive", sbu: "star" }));

      await open(wrapper);
      expect(chips(wrapper)).toEqual(["Inactive", "SBU Star"]);

      await wrapper.findAll(".v-chip")[1]?.find(".v-chip__close").trigger("click");

      expect(updates).toEqual([{ ...initial(), status: "inactive", sbu: "all" }]);
    });

    it("shows no chip row when every group is at its default", async () => {
      const { wrapper } = popover();

      await open(wrapper);

      expect(wrapper.find(".v-filter-popover__chips").exists()).toBe(false);
    });
  });

  describe("custom group control", () => {
    it("replaces the control, keeps the title, and writes through update", async () => {
      const { wrapper, updates } = popover(ref(initial()), {}, {
        status: ({ value, update }) =>
          h("button", { class: "custom", onClick: () => update("inactive") }, `custom ${value}`),
      });

      await open(wrapper);

      const [first, second] = groupsOf(wrapper);
      if (!first || !second) throw new Error("expected two groups");

      expect(first.find(".v-filter-popover__title").text()).toBe("Status");
      expect(first.find(".v-segmented-control").exists()).toBe(false);
      expect(first.find(".custom").text()).toBe("custom active");
      expect(second.find(".v-segmented-control").exists()).toBe(true);

      await first.find(".custom").trigger("click");

      expect(updates).toEqual([{ ...initial(), status: "inactive" }]);
    });
  });
});
