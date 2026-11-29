import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";

import VWorkspaceContext from "../../../src/components/navigation-sidebar/components/workspace-context/VWorkspaceContext.vue";
import type { WorkspaceContextSection } from "../../../src/components/navigation-sidebar/types/workspaceContext";

/**
 * A trigger that names the active workspace and the user, and a menu that
 * switches workspace, opens the profile and logs out. The popover is rendered
 * inline (teleport stubbed) so the menu is reachable from the wrapper.
 */

const ITEMS = [
  { id: "a", label: "Acme Corp" },
  { id: "b", label: "Beta" },
];

const TONE_CLASS = /^v-workspace-context__tile--(primary|success|warning)$/;

const USER = { name: "Jane Doe", email: "jane@example.com", role: "ADMIN" };

const render = (props: Record<string, unknown> = {}, slots: Record<string, string> = {}) =>
  mount(VWorkspaceContext, {
    props: {
      items: ITEMS,
      activeId: "a",
      caption: "Organization",
      switchHeading: "Switch organization",
      user: USER,
      ...props,
    },
    slots,
    global: { stubs: { teleport: true } },
  });

const openMenu = async (wrapper: ReturnType<typeof render>) => {
  await wrapper.find(".v-workspace-context__trigger").trigger("click");
  return wrapper;
};

const menuItems = (wrapper: ReturnType<typeof render>) =>
  wrapper.findAll(".v-workspace-context__item");

describe("VWorkspaceContext", () => {
  describe("single-list markup", () => {
    // Recorded from muzakit's BEM markup, not core's: it pins the single list's
    // markup from here on.
    it("renders the opened menu exactly as before", async () => {
      const wrapper = await openMenu(render({ headClickable: true, items: [...ITEMS, { id: "c", label: "Gamma" }] }));
      await expect(wrapper.html()).toMatchFileSnapshot("./__snapshots__/VWorkspaceContext.single-list.html");
    });
  });

  describe("floating wrapper", () => {
    it("marks the teleported wrapper so its square backing stays transparent", async () => {
      const wrapper = await openMenu(render());
      expect(wrapper.find(".v-floating-content.v-workspace-context-floating").exists()).toBe(true);
    });
  });

  describe("trigger", () => {
    it("shows the active label, initials and the user line", () => {
      const wrapper = render();
      expect(wrapper.find(".v-workspace-context__trigger-label").text()).toBe("Acme Corp");
      expect(wrapper.find(".v-workspace-context__tile").text()).toBe("AC");
      expect(wrapper.find(".v-workspace-context__trigger-user").text()).toBe("Jane Doe · ADMIN");
    });

    it("prefers displayName over name", () => {
      const wrapper = render({ user: { ...USER, displayName: "Jane D." } });
      expect(wrapper.find(".v-workspace-context__trigger-user").text()).toBe("Jane D. · ADMIN");
    });

    it("lets activeLabel override the label looked up from items", () => {
      const wrapper = render({ activeLabel: "Authoritative Name" });
      expect(wrapper.find(".v-workspace-context__trigger-label").text()).toBe("Authoritative Name");
    });

    it("shows the user's initials when there is no label", async () => {
      const wrapper = await openMenu(render({ items: [], activeId: null }));
      const tiles = wrapper.findAll(".v-workspace-context__tile");
      expect(tiles[0].text()).toBe("JD");
      expect(wrapper.find(".v-workspace-context__tile--lg").text()).toBe("JD");
    });

    it("takes the user's initials from displayName when given", () => {
      const wrapper = render({ items: [], activeId: null, user: { ...USER, displayName: "Max Power" } });
      expect(wrapper.find(".v-workspace-context__tile").text()).toBe("MP");
    });

    it("shows the user's initials for a sectioned menu with no visible entry", () => {
      const wrapper = render({ items: undefined, sections: [], activeId: null });
      expect(wrapper.find(".v-workspace-context__tile").text()).toBe("JD");
    });

    it("falls back to a question mark with neither a label nor a user", () => {
      const wrapper = render({ items: [], activeId: null, user: null });
      expect(wrapper.find(".v-workspace-context__tile").text()).toBe("?");
    });

    it("hides the text when collapsed and titles the button instead", () => {
      const wrapper = render({ collapsed: true });
      expect(wrapper.find(".v-workspace-context__trigger-text").exists()).toBe(false);
      expect(wrapper.find(".v-workspace-context__trigger").attributes("title")).toBe("Acme Corp");
    });

    it("names the collapsed button by its label", () => {
      const wrapper = render({ collapsed: true });
      expect(wrapper.find(".v-workspace-context__trigger").attributes("aria-label")).toBe("Acme Corp");
      expect(wrapper.find(".v-workspace-context__trigger-chevron").exists()).toBe(false);
    });

    it("shows a loading chevron while switching", () => {
      const wrapper = render({ switching: true });
      expect(wrapper.find(".v-workspace-context__trigger-chevron").exists()).toBe(true);
      expect(wrapper.findComponent({ name: "VIcon" }).props("loading")).toBe(true);
    });

    it("reflects the open state in aria-expanded", async () => {
      const wrapper = render();
      expect(wrapper.find(".v-workspace-context__trigger").attributes("aria-expanded")).toBe("false");
      await openMenu(wrapper);
      expect(wrapper.find(".v-workspace-context__trigger").attributes("aria-expanded")).toBe("true");
    });
  });

  describe("menu", () => {
    it("shows the caption under the active label", async () => {
      const wrapper = await openMenu(render());
      expect(wrapper.find(".v-workspace-context__head .v-workspace-context__caption").text())
        .toBe("Organization");
    });

    it("lists the switcher with the active item marked and disabled", async () => {
      const wrapper = await openMenu(render());
      expect(wrapper.find(".v-workspace-context__heading").text()).toBe("Switch organization");
      const rows = menuItems(wrapper).slice(0, 2);
      expect(rows[0].attributes("aria-current")).toBe("true");
      expect(rows[0].attributes("disabled")).toBeDefined();
      expect(rows[1].attributes("disabled")).toBeUndefined();
    });

    it("hides the switcher with a single item", async () => {
      const wrapper = await openMenu(render({ items: [ITEMS[0]] }));
      expect(wrapper.find(".v-workspace-context__heading").exists()).toBe(false);
    });

    it("disables every row while switching", async () => {
      const wrapper = await openMenu(render({ switching: true }));
      expect(menuItems(wrapper)[1].attributes("disabled")).toBeDefined();
    });

    it("renders the menu-footer slot", async () => {
      const wrapper = await openMenu(render({}, { "menu-footer": "<i class='foot'>v1</i>" }));
      expect(wrapper.find(".foot").text()).toBe("v1");
    });
  });

  describe("events", () => {
    it("emits switch with the id of the picked item", async () => {
      const wrapper = await openMenu(render());
      await menuItems(wrapper)[1].trigger("click");
      expect(wrapper.emitted("switch")).toEqual([["b"]]);
    });

    it("emits profile from the user row", async () => {
      const wrapper = await openMenu(render());
      await wrapper.find(".v-workspace-context__item--user").trigger("click");
      expect(wrapper.emitted("profile")).toHaveLength(1);
    });

    it("emits logout from the danger row", async () => {
      const wrapper = await openMenu(render());
      await wrapper.find(".v-workspace-context__item--danger").trigger("click");
      expect(wrapper.emitted("logout")).toHaveLength(1);
    });

    it("closes the menu before emitting", async () => {
      const wrapper = await openMenu(render());
      await wrapper.find(".v-workspace-context__item--danger").trigger("click");
      expect(wrapper.find(".v-workspace-context__menu").exists()).toBe(false);
    });

    it("emits head-click only when the head is clickable", async () => {
      const plain = await openMenu(render());
      expect(plain.find("button.v-workspace-context__head").exists()).toBe(false);

      const wrapper = await openMenu(render({ headClickable: true }));
      await wrapper.find("button.v-workspace-context__head").trigger("click");
      expect(wrapper.emitted("head-click")).toHaveLength(1);
    });
  });

  describe("sectioned format", () => {
    const PARTNERSHIPS: WorkspaceContextSection = {
      id: "partnership",
      heading: "Switch partnership",
      caption: "Partnership",
      variant: "switch",
      primary: true,
      items: [
        { id: "seller", label: "Seller Central" },
        { id: "vendor", label: "Vendor Central" },
      ],
    };

    const TOOLS: WorkspaceContextSection = {
      id: "tools",
      heading: "Switch workspace",
      caption: "Workspace",
      variant: "switch",
      permission: "admin",
      items: [{ id: "tools", label: "Tools" }],
    };

    const sectioned = (props: Record<string, unknown> = {}) =>
      render({
        items: undefined,
        switchHeading: undefined,
        sections: [PARTNERSHIPS, TOOLS],
        activeId: "seller",
        canAccess: () => true,
        ...props,
      });

    const headings = (wrapper: ReturnType<typeof render>) =>
      wrapper.findAll(".v-workspace-context__heading").map(node => node.text());

    const rowByLabel = (wrapper: ReturnType<typeof render>, label: string) => {
      const row = menuItems(wrapper).find(node => node.find(".v-workspace-context__label").exists()
        && node.find(".v-workspace-context__label").text() === label);
      if (!row) throw new Error(`No row "${label}"`);
      return row;
    };

    it("renders two sections in the given order under their own headings", async () => {
      const wrapper = await openMenu(sectioned());
      expect(headings(wrapper)).toEqual(["Switch partnership", "Switch workspace"]);
      expect(menuItems(wrapper).slice(0, 3).map(node => node.find(".v-workspace-context__label").text()))
        .toEqual(["Seller Central", "Vendor Central", "Tools"]);
    });

    it("shows a section that holds a single entry", async () => {
      const wrapper = await openMenu(sectioned());
      expect(headings(wrapper)).toContain("Switch workspace");
    });

    it("drops a section left without entries", async () => {
      const empty: WorkspaceContextSection = { ...TOOLS, items: [] };
      const wrapper = await openMenu(sectioned({ sections: [PARTNERSHIPS, empty] }));
      expect(headings(wrapper)).toEqual(["Switch partnership"]);
    });

    describe("variants", () => {
      it("checks the active entry of a switch section and disables it", async () => {
        const wrapper = await openMenu(sectioned());
        const row = rowByLabel(wrapper, "Seller Central");
        expect(row.attributes("aria-current")).toBe("true");
        expect(row.attributes("disabled")).toBeDefined();
        expect(row.find(".v-workspace-context__check").exists()).toBe(true);
      });

      it("marks the current entry of a link section without disabling it", async () => {
        const links: WorkspaceContextSection = { ...PARTNERSHIPS, variant: "link" };
        const wrapper = await openMenu(sectioned({ sections: [links] }));
        const row = rowByLabel(wrapper, "Seller Central");
        expect(row.attributes("aria-current")).toBe("true");
        expect(row.attributes("disabled")).toBeUndefined();
        expect(row.find(".v-workspace-context__check").exists()).toBe(false);
        expect(row.find(".v-workspace-context__arrow").exists()).toBe(true);
      });

      it("still disables a current link entry while switching", async () => {
        const links: WorkspaceContextSection = { ...PARTNERSHIPS, variant: "link" };
        const wrapper = await openMenu(sectioned({ sections: [links], switching: true }));
        expect(rowByLabel(wrapper, "Seller Central").attributes("disabled")).toBeDefined();
      });
    });

    describe("permissions", () => {
      it("shows a permission-gated section when the host grants it", async () => {
        const canAccess = vi.fn(() => true);
        const wrapper = await openMenu(sectioned({ canAccess }));
        expect(headings(wrapper)).toContain("Switch workspace");
        expect(canAccess).toHaveBeenCalledWith("admin");
      });

      it("hides a section, heading and entries, when the host denies it", async () => {
        const wrapper = await openMenu(sectioned({ canAccess: () => false }));
        expect(headings(wrapper)).toEqual(["Switch partnership"]);
        expect(wrapper.text()).not.toContain("Tools");
      });

      it("hides a denied entry and keeps the rest of its section", async () => {
        const gated: WorkspaceContextSection = {
          ...PARTNERSHIPS,
          items: [{ id: "seller", label: "Seller Central" }, { id: "vendor", label: "Vendor Central", permission: "vc" }],
        };
        const wrapper = await openMenu(sectioned({ sections: [gated], canAccess: () => false }));
        expect(wrapper.text()).toContain("Seller Central");
        expect(wrapper.text()).not.toContain("Vendor Central");
      });

      it("hides everything that names a permission when no check is supplied", async () => {
        const wrapper = await openMenu(sectioned({ canAccess: undefined }));
        expect(headings(wrapper)).toEqual(["Switch partnership"]);
      });
    });

    describe("choosing", () => {
      it("closes the menu and emits the section id and the entry id", async () => {
        const wrapper = await openMenu(sectioned());
        await rowByLabel(wrapper, "Tools").trigger("click");
        expect(wrapper.emitted("select")).toEqual([["tools", "tools"]]);
        expect(wrapper.emitted("switch")).toBeUndefined();
        expect(wrapper.find(".v-workspace-context__menu").exists()).toBe(false);
      });
    });

    describe("active entry", () => {
      it("marks exactly one entry across sections for the menu-wide id", async () => {
        const wrapper = await openMenu(sectioned({ activeId: "tools" }));
        const current = menuItems(wrapper).filter(node => node.attributes("aria-current") === "true");
        expect(current).toHaveLength(1);
        expect(current[0].find(".v-workspace-context__label").text()).toBe("Tools");
      });

      it("leaves every partnership entry selectable while the shared entry is active", async () => {
        const wrapper = await openMenu(sectioned({ activeId: "tools" }));
        expect(rowByLabel(wrapper, "Seller Central").attributes("disabled")).toBeUndefined();
        expect(rowByLabel(wrapper, "Vendor Central").attributes("disabled")).toBeUndefined();
      });

      it("lets a section's own active id override the menu-wide one", async () => {
        const own: WorkspaceContextSection = { ...PARTNERSHIPS, activeId: "vendor" };
        const wrapper = await openMenu(sectioned({ sections: [own, TOOLS], activeId: "tools" }));
        const current = menuItems(wrapper)
          .filter(node => node.attributes("aria-current") === "true")
          .map(node => node.find(".v-workspace-context__label").text());
        expect(current).toEqual(["Vendor Central", "Tools"]);
      });

      it("lets a section opt out of the menu-wide id with null", async () => {
        const none: WorkspaceContextSection = { ...PARTNERSHIPS, activeId: null };
        const wrapper = await openMenu(sectioned({ sections: [none, TOOLS], activeId: "seller" }));
        expect(rowByLabel(wrapper, "Seller Central").attributes("aria-current")).toBeUndefined();
      });
    });

    describe("head", () => {
      it("shows the menu-wide entry with its section's caption", async () => {
        const wrapper = await openMenu(sectioned({ activeId: "tools" }));
        expect(wrapper.find(".v-workspace-context__trigger-label").text()).toBe("Tools");
        expect(wrapper.find(".v-workspace-context__head .v-workspace-context__title").text()).toBe("Tools");
        expect(wrapper.find(".v-workspace-context__head .v-workspace-context__caption").text()).toBe("Workspace");
      });

      it("falls back to the component caption when the section has none", async () => {
        const bare: WorkspaceContextSection = { ...TOOLS, caption: undefined };
        const wrapper = await openMenu(sectioned({ sections: [PARTNERSHIPS, bare], activeId: "tools" }));
        expect(wrapper.find(".v-workspace-context__head .v-workspace-context__caption").text()).toBe("Organization");
      });

      it("shows the primary section's active entry when no menu-wide id is given", async () => {
        const primary: WorkspaceContextSection = { ...PARTNERSHIPS, activeId: "vendor" };
        const wrapper = await openMenu(sectioned({ sections: [TOOLS, primary], activeId: null }));
        expect(wrapper.find(".v-workspace-context__trigger-label").text()).toBe("Vendor Central");
        expect(wrapper.find(".v-workspace-context__head .v-workspace-context__caption").text()).toBe("Partnership");
      });

      it("uses the first section when none is marked primary", async () => {
        const unmarked: WorkspaceContextSection = { ...PARTNERSHIPS, primary: false };
        const wrapper = await openMenu(sectioned({ sections: [unmarked, TOOLS], activeId: "unknown" }));
        expect(wrapper.find(".v-workspace-context__trigger-label").text()).toBe("");
        const own: WorkspaceContextSection = { ...unmarked, activeId: "seller" };
        const again = await openMenu(sectioned({ sections: [own, TOOLS], activeId: "unknown" }));
        expect(again.find(".v-workspace-context__trigger-label").text()).toBe("Seller Central");
      });

      it("lets activeLabel override the title", async () => {
        const wrapper = await openMenu(sectioned({ activeId: "tools", activeLabel: "Custom" }));
        expect(wrapper.find(".v-workspace-context__trigger-label").text()).toBe("Custom");
        expect(wrapper.find(".v-workspace-context__head .v-workspace-context__title").text()).toBe("Custom");
      });

      it("colours the head tile like the row of the same entry", async () => {
        const wrapper = await openMenu(sectioned({ activeId: "tools" }));
        const rowTile = rowByLabel(wrapper, "Tools").find(".v-workspace-context__tile").classes();
        expect(wrapper.find(".v-workspace-context__head .v-workspace-context__tile").classes())
          .toEqual(expect.arrayContaining(rowTile.filter(name => TONE_CLASS.test(name))));
      });
    });

    describe("dev warnings", () => {
      it("warns when both formats are given and lets sections win", async () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        const wrapper = await openMenu(sectioned({ items: ITEMS }));
        expect(warn).toHaveBeenCalledWith(expect.stringContaining("`sections` wins"));
        expect(headings(wrapper)).toEqual(["Switch partnership", "Switch workspace"]);
        warn.mockRestore();
      });

      it("warns about an id repeated across sections", () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        sectioned({ sections: [PARTNERSHIPS, { ...TOOLS, items: [{ id: "seller", label: "Dup" }] }] });
        expect(warn).toHaveBeenCalledWith(expect.stringContaining("Duplicate item id \"seller\""));
        warn.mockRestore();
      });
    });
  });
});
