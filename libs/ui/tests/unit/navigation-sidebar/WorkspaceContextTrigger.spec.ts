import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import WorkspaceContextTrigger from "../../../src/components/navigation-sidebar/components/workspace-context/WorkspaceContextTrigger.vue";

const USER = { name: "Jane Doe", role: "Admin" };

const render = (props: Record<string, unknown> = {}) =>
  mount(WorkspaceContextTrigger, {
    props: {
      activeLabel: "Acme Corp",
      headInitials: "AC",
      headTile: 1,
      user: USER,
      collapsed: false,
      switching: false,
      open: false,
      ...props,
    },
  });

describe("WorkspaceContextTrigger", () => {
  it("is a button declaring a menu popup", () => {
    const button = render().find("button");
    expect(button.attributes("type")).toBe("button");
    expect(button.attributes("aria-haspopup")).toBe("menu");
  });

  it("reflects the open state", () => {
    const wrapper = render({ open: true });
    expect(wrapper.attributes("aria-expanded")).toBe("true");
    expect(wrapper.classes()).toContain("v-workspace-context__trigger--open");
  });

  it("draws the head tile with its tone", () => {
    const tile = render().find(".v-workspace-context__tile");
    expect(tile.text()).toBe("AC");
    expect(tile.classes()).toContain("v-workspace-context__tile--success");
  });

  it("shows the label and the user line, display name first", () => {
    const wrapper = render({ user: { ...USER, displayName: "Jane" } });
    expect(wrapper.find(".v-workspace-context__trigger-label").text()).toBe("Acme Corp");
    expect(wrapper.find(".v-workspace-context__trigger-user").text()).toBe("Jane · Admin");
  });

  it("drops the role separator when there is no role", () => {
    const wrapper = render({ user: { name: "Jane Doe" } });
    expect(wrapper.find(".v-workspace-context__trigger-user").text()).toBe("Jane Doe");
  });

  it("shows no user line and no avatar without a user", () => {
    const wrapper = render({ user: null });
    expect(wrapper.find(".v-workspace-context__trigger-user").exists()).toBe(false);
    expect(wrapper.findComponent({ name: "VAvatar" }).exists()).toBe(false);
  });

  it("collapsed, keeps only the tile and names itself by the label", () => {
    const wrapper = render({ collapsed: true });
    expect(wrapper.find(".v-workspace-context__trigger-text").exists()).toBe(false);
    expect(wrapper.findComponent({ name: "VAvatar" }).exists()).toBe(false);
    expect(wrapper.find(".v-workspace-context__trigger-chevron").exists()).toBe(false);
    expect(wrapper.attributes("title")).toBe("Acme Corp");
    expect(wrapper.attributes("aria-label")).toBe("Acme Corp");
  });

  it("expanded, carries no title or aria-label over its visible text", () => {
    const wrapper = render();
    expect(wrapper.attributes("title")).toBeUndefined();
    expect(wrapper.attributes("aria-label")).toBeUndefined();
  });

  it("spins the chevron while switching", () => {
    expect(render({ switching: true }).findComponent({ name: "VIcon" }).props("loading")).toBe(true);
  });
});
