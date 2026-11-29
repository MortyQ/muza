import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import WorkspaceContextMenu from "../../../src/components/navigation-sidebar/components/workspace-context/WorkspaceContextMenu.vue";
import type { WorkspaceContextGroup } from "../../../src/components/navigation-sidebar/types/workspaceContext";

const SWITCH: WorkspaceContextGroup = {
  id: "partnership",
  heading: "Switch partnership",
  variant: "switch",
  caption: undefined,
  primary: true,
  entries: [
    { id: "seller", label: "Seller Central", tile: 0, active: true },
    { id: "vendor", label: "Vendor Central", tile: 1, active: false },
  ],
};

const LINKS: WorkspaceContextGroup = {
  id: "tools",
  heading: "Tools",
  variant: "link",
  caption: undefined,
  primary: false,
  entries: [{ id: "tools", label: "Tools", tile: 2, active: true }],
};

const render = (props: Record<string, unknown> = {}, slots: Record<string, string> = {}) =>
  mount(WorkspaceContextMenu, {
    props: {
      activeLabel: "Seller Central",
      head: { label: "Seller Central", tile: 0, caption: "Partnership" },
      headInitials: "SC",
      groups: [SWITCH, LINKS],
      user: { name: "Jane Doe", email: "jane@example.com" },
      switching: false,
      headClickable: false,
      up: false,
      right: false,
      ...props,
    },
    slots,
  });

const rows = (wrapper: ReturnType<typeof render>) =>
  wrapper.findAll(".v-workspace-context__item:not(.v-workspace-context__item--user):not(.v-workspace-context__item--danger)");

describe("WorkspaceContextMenu", () => {
  it("heads with the active label and the caption", () => {
    const head = render().find(".v-workspace-context__head");
    expect(head.element.tagName).toBe("DIV");
    expect(head.find(".v-workspace-context__title").text()).toBe("Seller Central");
    expect(head.find(".v-workspace-context__caption").text()).toBe("Partnership");
  });

  it("makes the head a button that emits head-click when clickable", async () => {
    const wrapper = render({ headClickable: true });
    const head = wrapper.find("button.v-workspace-context__head");
    await head.trigger("click");
    expect(wrapper.emitted("head-click")).toHaveLength(1);
  });

  it("emits nothing from an unclickable head", async () => {
    const wrapper = render();
    await wrapper.find(".v-workspace-context__head").trigger("click");
    expect(wrapper.emitted("head-click")).toBeUndefined();
  });

  it("draws one section per group, in order", () => {
    const headings = render().findAll(".v-workspace-context__heading").map(node => node.text());
    expect(headings).toEqual(["Switch partnership", "Tools"]);
  });

  it("checks and disables the active switch entry", () => {
    const [active, other] = rows(render());
    expect(active?.attributes("aria-current")).toBe("true");
    expect(active?.attributes("disabled")).toBeDefined();
    expect(active?.find(".v-workspace-context__check").exists()).toBe(true);
    expect(other?.attributes("disabled")).toBeUndefined();
  });

  it("marks the current link entry, keeps it clickable and shows an arrow", () => {
    const link = rows(render())[2];
    expect(link?.attributes("aria-current")).toBe("true");
    expect(link?.attributes("disabled")).toBeUndefined();
    expect(link?.find(".v-workspace-context__arrow").exists()).toBe(true);
  });

  it("disables every entry while switching", () => {
    expect(rows(render({ switching: true })).every(row => row.attributes("disabled") !== undefined))
      .toBe(true);
  });

  it("emits pick with the group and the entry", async () => {
    const wrapper = render();
    await rows(wrapper)[1]?.trigger("click");
    const [group, entry] = wrapper.emitted<[WorkspaceContextGroup, { id: string }]>("pick")?.[0] ?? [];
    expect(group?.id).toBe("partnership");
    expect(entry?.id).toBe("vendor");
  });

  it("emits profile and logout from the user block", async () => {
    const wrapper = render();
    await wrapper.find(".v-workspace-context__item--user").trigger("click");
    await wrapper.find(".v-workspace-context__item--danger").trigger("click");
    expect(wrapper.emitted("profile")).toHaveLength(1);
    expect(wrapper.emitted("logout")).toHaveLength(1);
  });

  it("drops the user row, not the log-out row, without a user", () => {
    const wrapper = render({ user: null });
    expect(wrapper.find(".v-workspace-context__item--user").exists()).toBe(false);
    expect(wrapper.find(".v-workspace-context__item--danger").exists()).toBe(true);
  });

  it.each([
    [{ up: true, right: false }, ["v-workspace-context__menu--up"]],
    [{ up: false, right: true }, ["v-workspace-context__menu--right"]],
    [{ up: true, right: true }, ["v-workspace-context__menu--up", "v-workspace-context__menu--right"]],
  ])("grows from the corner of %o", (placement, classes) => {
    expect(render(placement).classes()).toEqual(expect.arrayContaining(classes));
  });

  it("renders the menu-footer slot last", () => {
    const wrapper = render({}, { "menu-footer": "<i class='foot'>v1</i>" });
    expect(wrapper.element.lastElementChild?.className).toBe("foot");
  });
});
