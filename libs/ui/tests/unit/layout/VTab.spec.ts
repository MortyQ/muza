import { defineComponent } from "vue";

import { flushPromises, mount, type VueWrapper } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";

import VTab, { type ITab, type TabSelectedPayload } from "../../../src/components/layout/VTab.vue";
import { createTestRouter } from "../../setup/mount";

const TABS: ITab[] = [
  { id: "overview", label: "Overview", icon: "lucide:layout-dashboard" },
  { id: "sales", label: "Sales" },
  { id: "settings", label: "Settings", disabled: true },
  { id: "audit", label: "Audit" },
];

const stubs = { Icon: true, VFloating: true, VButton: true };

interface Mounted {
  w: VueWrapper
  router: ReturnType<typeof createTestRouter>
}

async function tabs(
  props: Record<string, unknown> = {},
  slots: Record<string, unknown> = {},
  hash = "",
  attach = false,
): Promise<Mounted> {
  const router = createTestRouter();
  await router.push(hash ? `/${hash}` : "/");
  await router.isReady();

  const w = mount(VTab, {
    props: { tabs: TABS, ...props },
    slots: slots as Record<string, string>,
    global: { plugins: [router], stubs },
    attachTo: attach ? document.body : undefined,
  });
  await flushPromises();
  return { w, router };
}

/** The strip re-splits after a tick and an animation frame. */
const settle = async () => {
  await flushPromises();
  await new Promise(resolve => setTimeout(resolve, 30));
};

const buttons = (w: VueWrapper) => w.findAll(".v-tab-btn");
const activeId = (w: VueWrapper) => w.find(".v-tab-btn--active").attributes("data-tab-id");
const selections = (w: VueWrapper) =>
  (w.emitted("tabSelected") ?? []).map(args => (args[0] as TabSelectedPayload).tabId);
const lastPayload = (w: VueWrapper) =>
  (w.emitted("tabSelected") ?? []).at(-1)?.[0] as TabSelectedPayload;
const exposed = (w: VueWrapper) => w.vm as unknown as {
  currentTabId: number | string | null
  activeTabId: number | string | null
  selectTab: (id: number | string) => void
};

describe("VTab", () => {
  describe("rendering", () => {
    it("renders one tab button per tab, in order", async () => {
      const { w } = await tabs();
      expect(buttons(w).map(b => b.text())).toEqual(["Overview", "Sales", "Settings", "Audit"]);
    });

    it("renders no header at all for an empty tab list", async () => {
      const { w } = await tabs({ tabs: [] });
      expect(w.find(".v-tab__header").exists()).toBe(false);
    });

    it("renders an icon only for the tabs that declare one", async () => {
      const { w } = await tabs();
      expect(buttons(w)[0].find(".v-tab__icon").exists()).toBe(true);
      expect(buttons(w)[1].find(".v-tab__icon").exists()).toBe(false);
    });

    it("passes a tab's own styles through", async () => {
      const { w } = await tabs({ tabs: [{ id: "a", label: "A", styles: "uppercase" }] });
      expect(buttons(w)[0].classes()).toContain("uppercase");
    });
  });

  describe("initial tab", () => {
    it("falls back to the first tab", async () => {
      const { w } = await tabs();
      expect(activeId(w)).toBe("overview");
    });

    it("prefers the tab marked activeByDefault", async () => {
      const withDefault = TABS.map(t => t.id === "sales" ? { ...t, activeByDefault: true } : t);
      const { w } = await tabs({ tabs: withDefault });
      expect(activeId(w)).toBe("sales");
    });

    it("skips a disabled first tab", async () => {
      const { w } = await tabs({ tabs: [{ id: "a", label: "A", disabled: true }, { id: "b", label: "B" }] });
      expect(activeId(w)).toBe("b");
    });

    it("prefers a matching URL hash over activeByDefault", async () => {
      const withDefault = TABS.map(t => t.id === "sales" ? { ...t, activeByDefault: true } : t);
      const { w } = await tabs({ tabs: withDefault }, {}, "#tab-audit");
      expect(activeId(w)).toBe("audit");
    });

    it("ignores a hash that matches no tab", async () => {
      const { w } = await tabs({}, {}, "#tab-nonsense");
      expect(activeId(w)).toBe("overview");
    });

    it("ignores the hash entirely when useHash is off", async () => {
      const { w } = await tabs({ useHash: false }, {}, "#tab-audit");
      expect(activeId(w)).toBe("overview");
    });

    it("announces the initial tab once on mount", async () => {
      const { w } = await tabs();
      expect(selections(w)).toEqual(["overview"]);
    });
  });

  describe("active tab fallback", () => {
    it("exposes activeTabId alongside currentTabId", async () => {
      const { w } = await tabs();
      expect(exposed(w).activeTabId).toBe("overview");
      expect(exposed(w).currentTabId).toBe("overview");
    });

    it("keeps the first tab active until a late-arriving named tab exists", async () => {
      const { w } = await tabs({ tabs: [] });
      await w.setProps({ tabs: [{ id: "a", label: "A" }, { id: "b", label: "B" }] });
      await settle();
      expect(exposed(w).activeTabId).toBe("a");
      expect(activeId(w)).toBe("a");
    });

    it("hands activeTabId to the tabs-right slot", async () => {
      const { w } = await tabs({}, {
        "tabs-right": `<template #tabs-right="{ currentTabId }">
          <b class='right'>{{ currentTabId }}</b>
        </template>`,
      });
      expect(w.find(".right").text()).toBe("overview");
      await buttons(w)[1].trigger("click");
      expect(w.find(".right").text()).toBe("sales");
    });
  });

  describe("selection", () => {
    it("switches immediately in auto mode", async () => {
      const { w } = await tabs();
      await buttons(w)[1].trigger("click");
      expect(activeId(w)).toBe("sales");
    });

    it("mirrors the active tab in aria-selected", async () => {
      const { w } = await tabs();
      await buttons(w)[1].trigger("click");
      expect(buttons(w).map(b => b.attributes("aria-selected")))
        .toEqual(["false", "true", "false", "false"]);
    });

    it("ignores a disabled tab", async () => {
      const { w } = await tabs();
      await buttons(w)[2].trigger("click");
      expect(activeId(w)).toBe("overview");
      expect(selections(w)).toEqual(["overview"]);
    });

    it("emits tabSelected with the tab and a callback", async () => {
      const { w } = await tabs();
      await buttons(w)[1].trigger("click");

      const last = lastPayload(w);
      expect(last.tabId).toBe("sales");
      expect(last.tab?.label).toBe("Sales");
      expect(typeof last.callback).toBe("function");
    });

    it("lets a parent drive the active tab through the exposed selectTab", async () => {
      const { w } = await tabs();
      exposed(w).selectTab("audit");
      await flushPromises();
      expect(exposed(w).currentTabId).toBe("audit");
    });
  });

  describe("controlled mode", () => {
    it("does not switch until the callback runs", async () => {
      const { w } = await tabs({ tabSelectionMode: "controlled" });
      await buttons(w)[1].trigger("click");
      expect(activeId(w)).toBe("overview");
    });

    it("switches once the parent calls the callback", async () => {
      const { w } = await tabs({ tabSelectionMode: "controlled" });
      await buttons(w)[1].trigger("click");

      lastPayload(w).callback();
      await flushPromises();
      expect(activeId(w)).toBe("sales");
    });

    it("hands the whole tab to the parent, not just its id", async () => {
      const { w } = await tabs({ tabSelectionMode: "controlled" });
      await buttons(w)[1].trigger("click");
      expect(lastPayload(w).tab?.label).toBe("Sales");
    });
  });

  describe("url hash", () => {
    it("writes the hash into the route", async () => {
      const { w, router } = await tabs();
      await buttons(w)[1].trigger("click");
      await flushPromises();
      expect(router.currentRoute.value.hash).toBe("#tab-sales");
    });

    it("leaves the route alone when useHash is off", async () => {
      const { w, router } = await tabs({ useHash: false });
      await buttons(w)[1].trigger("click");
      await flushPromises();
      expect(router.currentRoute.value.hash).toBe("");
    });

    it("follows an external hash change", async () => {
      const { w, router } = await tabs();
      await router.push({ hash: "#tab-audit" });
      await flushPromises();
      expect(activeId(w)).toBe("audit");
    });
  });

  describe("reset", () => {
    it("returns to the first tab when the flag flips on", async () => {
      const { w } = await tabs();
      await buttons(w)[1].trigger("click");
      await flushPromises();
      await w.setProps({ reset: true });
      await flushPromises();
      expect(activeId(w)).toBe("overview");
    });
  });

  describe("keyboard: arrows browse, Enter and Space select", () => {
    const focused = () => document.activeElement?.getAttribute("data-tab-id");

    async function press(key: string, from = "overview") {
      const { w } = await tabs({}, {}, "", true);
      const index = TABS.findIndex(t => t.id === from);
      await buttons(w)[index].trigger("click");
      (buttons(w)[index].element as HTMLElement).focus();
      await buttons(w)[index].trigger("keydown", { key });
      return w;
    }

    it("ArrowRight moves focus to the next tab without selecting it", async () => {
      const w = await press("ArrowRight");
      expect(focused()).toBe("sales");
      expect(activeId(w)).toBe("overview");
    });

    it("ArrowRight skips a disabled tab", async () => {
      await press("ArrowRight", "sales");
      expect(focused()).toBe("audit");
    });

    it("ArrowRight wraps around", async () => {
      await press("ArrowRight", "audit");
      expect(focused()).toBe("overview");
    });

    it("ArrowLeft moves back and wraps", async () => {
      await press("ArrowLeft");
      expect(focused()).toBe("audit");
      await press("ArrowLeft", "sales");
      expect(focused()).toBe("overview");
    });

    it("Home and End jump to the ends of the enabled set", async () => {
      await press("Home", "audit");
      expect(focused()).toBe("overview");
      await press("End");
      expect(focused()).toBe("audit");
    });

    it("ignores other keys", async () => {
      await press("a");
      expect(focused()).toBe("overview");
    });

    it("never emits tabSelected while browsing, so controlled mode asks nothing", async () => {
      const { w } = await tabs({ tabSelectionMode: "controlled" }, {}, "", true);
      (buttons(w)[0].element as HTMLElement).focus();
      await buttons(w)[0].trigger("keydown", { key: "ArrowRight" });
      await buttons(w)[1].trigger("keydown", { key: "End" });
      expect(selections(w)).toEqual(["overview"]);
    });

    it("selects the focused tab on its native click (Enter and Space)", async () => {
      const { w } = await tabs({}, {}, "", true);
      (buttons(w)[0].element as HTMLElement).focus();
      await buttons(w)[0].trigger("keydown", { key: "ArrowRight" });
      await buttons(w)[1].trigger("click");
      expect(activeId(w)).toBe("sales");
    });

    it("does nothing, and does not throw, when every tab is disabled", async () => {
      const { w } = await tabs({ tabs: TABS.map(t => ({ ...t, disabled: true })) });
      await expect(w.find(".v-tab__nav").trigger("keydown", { key: "ArrowRight" }))
        .resolves.not.toThrow();
    });

    it("prevents default only for the keys it handles", async () => {
      const { w } = await tabs();
      const handled = vi.fn();
      const ignored = vi.fn();
      await w.find(".v-tab__nav").trigger("keydown", { key: "ArrowRight", preventDefault: handled });
      await w.find(".v-tab__nav").trigger("keydown", { key: "a", preventDefault: ignored });
      expect(handled).toHaveBeenCalled();
      expect(ignored).not.toHaveBeenCalled();
    });

    it("makes the focused tab the only tab stop", async () => {
      const { w } = await tabs();
      await buttons(w)[1].trigger("focus");
      expect(buttons(w).map(b => b.attributes("tabindex"))).toEqual(["-1", "0", "-1", "-1"]);
    });
  });

  describe("accessibility", () => {
    it("marks the nav as a tablist of tabs", async () => {
      const { w } = await tabs();
      expect(w.find(".v-tab__nav").attributes("role")).toBe("tablist");
      expect(buttons(w).every(b => b.attributes("role") === "tab")).toBe(true);
    });

    it("gives only the active tab a panel to control", async () => {
      // Only the active panel is rendered; aria-controls on the others would point at nothing.
      const { w } = await tabs();
      const panelId = w.find(".v-tab__panel").attributes("id");
      expect(buttons(w).map(b => b.attributes("aria-controls")))
        .toEqual([panelId, undefined, undefined, undefined]);
    });

    it("uses a roving tabindex so Tab lands on the active tab only", async () => {
      const { w } = await tabs();
      expect(buttons(w).map(b => b.attributes("tabindex"))).toEqual(["0", "-1", "-1", "-1"]);
    });

    it("takes a disabled tab out of the tab order", async () => {
      const { w } = await tabs();
      expect(buttons(w)[2].attributes("tabindex")).toBe("-1");
    });

    it("pairs the panel back to its tab with namespaced ids", async () => {
      const { w } = await tabs();
      const [first] = buttons(w);
      const panel = w.find(".v-tab__panel");
      expect(panel.attributes("role")).toBe("tabpanel");
      // Never the bare `tab-<id>`: that equals the `#tab-<id>` URL hash and scrolls to the tab.
      expect(first.attributes("id")).toMatch(/-tab-overview$/);
      expect(first.attributes("id")).not.toBe("tab-overview");
      expect(panel.attributes("id")).not.toBe("tabpanel-overview");
      expect(panel.attributes("aria-labelledby")).toBe(first.attributes("id"));
    });

    it("keeps ids unique across two tab sets with the same tab ids", async () => {
      const router = createTestRouter();
      await router.push("/");
      await router.isReady();
      const Host = defineComponent({
        components: { VTab },
        setup: () => ({ list: TABS }),
        template: "<div><VTab :tabs=\"list\" :use-hash=\"false\" /><VTab :tabs=\"list\" :use-hash=\"false\" /></div>",
      });
      const w = mount(Host, { global: { plugins: [router], stubs } });
      await flushPromises();

      const ids = w.findAll("[id]").map(el => el.attributes("id"));
      expect(ids.length).toBeGreaterThan(0);
      expect(new Set(ids).size).toBe(ids.length);
    });
  });

  describe("counts", () => {
    it("shows a count formatted as a number", async () => {
      const { w } = await tabs({ tabs: [{ id: "a", label: "A", count: 1234 }] });
      expect(buttons(w)[0].find(".v-tab__count").text()).toBe("1,234");
    });

    it("shows a count of 0", async () => {
      const { w } = await tabs({ tabs: [{ id: "a", label: "A", count: 0 }] });
      expect(buttons(w)[0].find(".v-tab__count").text()).toBe("0");
    });

    it("shows no count when it is undefined", async () => {
      const { w } = await tabs();
      expect(w.find(".v-tab__count").exists()).toBe(false);
    });
  });

  describe("loading", () => {
    it("stands a skeleton in for the strip while there are no tabs yet", async () => {
      const { w } = await tabs({ tabs: [], loading: true });
      const skeleton = w.find(".v-tab__loading");
      expect(skeleton.attributes("role")).toBe("status");
      expect(skeleton.attributes("aria-label")).toBe("Loading tabs");
      expect(skeleton.attributes("aria-busy")).toBe("true");
      expect(w.findAll(".v-tab__skeleton")).toHaveLength(3);
      expect(w.find(".v-tab__nav").exists()).toBe(false);
    });

    it("keeps the real strip while loading with tabs, and a loader in the empty panel", async () => {
      const { w } = await tabs({ loading: true });
      expect(w.find(".v-tab__loading").exists()).toBe(false);
      expect(buttons(w)).toHaveLength(TABS.length);
      expect(w.find(".v-tab__panel").exists()).toBe(false);
      expect(w.find(".v-tab__panel-loading").exists()).toBe(true);
    });
  });

  describe("content", () => {
    it("renders the slot named after the active tab", async () => {
      const { w } = await tabs({}, {
        overview: "<p class='overview-body'>Overview</p>",
        sales: "<p class='sales-body'>Sales</p>",
      });
      expect(w.find(".overview-body").exists()).toBe(true);
      expect(w.find(".sales-body").exists()).toBe(false);

      await buttons(w)[1].trigger("click");
      expect(w.find(".sales-body").exists()).toBe(true);
      expect(w.find(".overview-body").exists()).toBe(false);
    });

    it("falls back to the tab's component", async () => {
      const TabBody = defineComponent({ name: "TabBody", template: "<p class='component-body'>C</p>" });
      const { w } = await tabs({ tabs: [{ id: "one", label: "One", component: TabBody }] });
      expect(w.find(".component-body").exists()).toBe(true);
    });
  });

  describe("actions area", () => {
    it("renders tabs-right", async () => {
      const { w } = await tabs({}, { "tabs-right": "<b class='right'>R</b>" });
      expect(w.find(".v-tab__right .right").exists()).toBe(true);
    });

    it("renders an empty teleport target when one is asked for", async () => {
      // Always mounted: a Teleport from inside the panel needs the target before the panel.
      const { w } = await tabs({ actionsTargetId: "tab-actions" });
      expect(w.find("#tab-actions").exists()).toBe(true);
      expect(w.find("#tab-actions").text()).toBe("");
    });

    it("renders no actions area when neither is present", async () => {
      const { w } = await tabs();
      expect(w.find(".v-tab__right").exists()).toBe(false);
    });

    it("renders a per-tab icon slot when the tab has no icon of its own", async () => {
      const { w } = await tabs({}, { "tab-icon-sales": "<b class='sales-icon'>i</b>" });
      expect(w.find(".sales-icon").exists()).toBe(true);
    });
  });

  describe("overflow", () => {
    it("shows every tab and no more-button when nothing overflows", async () => {
      // jsdom reports zero widths, so calculateVisibleTabs bails out early and
      // leaves the full list visible. Real layout is in the browser project.
      const { w } = await tabs();
      expect(buttons(w)).toHaveLength(TABS.length);
      expect(w.find(".v-tab__more").exists()).toBe(false);
    });
  });
});

describe("VTab — overflow menu", () => {
  const original = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "offsetWidth");

  afterEach(() => {
    if (original) Object.defineProperty(HTMLElement.prototype, "offsetWidth", original);
  });

  // jsdom has no layout: give the strip 200px and every tab 100px so only one tab fits.
  const overflowing = async () => {
    Object.defineProperty(HTMLElement.prototype, "offsetWidth", {
      configurable: true,
      get(this: HTMLElement) {
        return this.classList.contains("v-tab__list-wrapper") ? 200 : 100;
      },
    });
    const { w } = await tabs({
      tabs: [
        { id: "a", label: "A" },
        { id: "b", label: "B", count: 5 },
        { id: "c", label: "C" },
      ],
    });
    await settle();
    return w;
  };

  it("moves the tabs that do not fit into the more menu, with their counts", async () => {
    const w = await overflowing();
    expect(buttons(w).map(b => b.text())).toEqual(["A"]);

    const items = w.findComponent({ name: "VFloating" }).props("items") as { label: string }[];
    expect(items.map(i => i.label)).toEqual(["B (5)", "C"]);
  });

  it("selects a tab picked from the more menu", async () => {
    const w = await overflowing();
    w.findComponent({ name: "VFloating" }).vm.$emit("select", "b");
    await flushPromises();
    expect(exposed(w).currentTabId).toBe("b");
  });

  it("falls the tab stop back to the first visible tab when the active one is in overflow", async () => {
    const w = await overflowing();
    w.findComponent({ name: "VFloating" }).vm.$emit("select", "c");
    await flushPromises();
    expect(buttons(w).map(b => b.attributes("tabindex"))).toEqual(["0"]);
  });
});

describe("VTab — mixed tabs", () => {
  afterEach(() => vi.restoreAllMocks());

  it("warns once and stays out of route mode when only some tabs have a route", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const { w, router } = await tabs({
      tabs: [{ id: "a", label: "A", to: "/target" }, { id: "b", label: "B" }],
      useHash: false,
    });
    await w.setProps({ tabs: [{ id: "a", label: "A", to: "/target" }, { id: "c", label: "C" }] });

    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0][0]).toContain("b");
    expect(w.find("[role=tabpanel]").exists()).toBe(true);

    await buttons(w)[1].trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.path).toBe("/");
  });
});

describe("VTab — route mode", () => {
  const ROUTED: ITab[] = [
    { id: "home", label: "Home", to: { name: "home" } },
    { id: "target", label: "Target", to: { name: "target" } },
  ];

  const active = (w: VueWrapper) =>
    buttons(w).filter(b => b.classes().includes("v-tab-btn--active")).map(b => b.text());

  it("lights the tab whose route is current", async () => {
    const { w, router } = await tabs({ tabs: ROUTED });
    expect(active(w)).toEqual(["Home"]);

    await router.push("/target");
    await flushPromises();
    expect(active(w)).toEqual(["Target"]);
  });

  it("keeps the parent tab lit on a nested child path", async () => {
    const { w, router } = await tabs({ tabs: ROUTED });
    await router.push("/target/42");
    await flushPromises();
    expect(active(w)).toEqual(["Target"]);
  });

  it("falls back to the first tab when no route matches", async () => {
    const { w } = await tabs({ tabs: [ROUTED[1], { id: "deep", label: "Deep", to: "/target/deep" }] });
    expect(active(w)).toEqual(["Target"]);
  });

  it("never touches the hash", async () => {
    const { w, router } = await tabs({ tabs: ROUTED });
    await buttons(w)[1].trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.hash).toBe("");
  });

  it("renders no panel and links no tab to one", async () => {
    const { w } = await tabs({ tabs: ROUTED });
    expect(w.find("[role=tabpanel]").exists()).toBe(false);
    expect(buttons(w).every(b => b.attributes("aria-controls") === undefined)).toBe(true);
  });

  it("renders no loader either while loading", async () => {
    const { w } = await tabs({ tabs: ROUTED, loading: true });
    expect(w.find(".v-tab__panel-loading").exists()).toBe(false);
  });

  it("navigates and announces the tab on click", async () => {
    const { w, router } = await tabs({ tabs: ROUTED });
    await buttons(w)[1].trigger("click");
    await flushPromises();

    expect(router.currentRoute.value.name).toBe("target");
    expect(selections(w)).toEqual(["home", "target"]);
  });

  it("does nothing when the active tab is clicked", async () => {
    const { w } = await tabs({ tabs: ROUTED });
    await buttons(w)[0].trigger("click");
    expect(selections(w)).toEqual(["home"]);
  });

  it("navigates only when the parent calls back in controlled mode", async () => {
    const { w, router } = await tabs({ tabs: ROUTED, tabSelectionMode: "controlled" });
    await buttons(w)[1].trigger("click");
    await flushPromises();
    expect(router.currentRoute.value.name).toBe("home");

    lastPayload(w).callback();
    await flushPromises();
    expect(router.currentRoute.value.name).toBe("target");
  });
});
