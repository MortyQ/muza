import type { EffectScope } from "vue";

import { afterEach, describe, expect, it, vi } from "vitest";

import { useWorkspaceContext } from "../../../src/components/navigation-sidebar/composables/useWorkspaceContext";
import type {
  UseWorkspaceContextOptions,
  WorkspaceContextSection,
} from "../../../src/components/navigation-sidebar/types/workspaceContext";
import { withScope } from "../../setup/scope";

/**
 * The resolver behind `VWorkspaceContext`: both data formats become one list of
 * groups, filtered by the host's permission check, with one head the trigger and
 * the menu share. Ported from the resolver half of core's mounted spec, run here
 * without mounting.
 */

const ITEMS = [
  { id: "a", label: "Acme Corp" },
  { id: "b", label: "Beta" },
];

const USER = { name: "Jane Doe", email: "jane@example.com", role: "ADMIN" };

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

const scopes: EffectScope[] = [];

afterEach(() => {
  scopes.splice(0).forEach(scope => scope.stop());
});

const resolve = (options: Partial<UseWorkspaceContextOptions> = {}) => {
  const { result, scope } = withScope(() => useWorkspaceContext({
    items: ITEMS,
    sections: undefined,
    activeId: "a",
    activeLabel: undefined,
    caption: "Organization",
    switchHeading: "Switch organization",
    canAccess: () => undefined,
    user: USER,
    ...options,
  }));
  scopes.push(scope);
  return result;
};

const sectioned = (options: Partial<UseWorkspaceContextOptions> = {}) =>
  resolve({
    items: undefined,
    sections: [PARTNERSHIPS, TOOLS],
    activeId: "seller",
    canAccess: () => () => true,
    ...options,
  });

const labels = (result: ReturnType<typeof resolve>) =>
  result.groups.value.flatMap(group => group.entries.map(entry => entry.label));

const active = (result: ReturnType<typeof resolve>) =>
  result.groups.value.flatMap(group =>
    group.entries.filter(entry => entry.active).map(entry => entry.label));

describe("useWorkspaceContext", () => {
  describe("single list", () => {
    it("becomes one switch group under the given heading", () => {
      const result = resolve();
      expect(result.groups.value).toHaveLength(1);
      expect(result.groups.value[0]?.heading).toBe("Switch organization");
      expect(result.groups.value[0]?.variant).toBe("switch");
      expect(active(result)).toEqual(["Acme Corp"]);
    });

    it("draws no group with fewer than two items", () => {
      expect(resolve({ items: [{ id: "a", label: "Acme Corp" }] }).groups.value).toEqual([]);
      expect(resolve({ items: [] }).groups.value).toEqual([]);
    });

    it("heads with the active item and the menu caption", () => {
      const result = resolve({ activeId: "b" });
      expect(result.head.value).toEqual({ label: "Beta", tile: 1, caption: "Organization" });
      expect(result.headInitials.value).toBe("B");
    });
  });

  describe("sections", () => {
    it("keeps the given order, each under its own heading", () => {
      const result = sectioned();
      expect(result.groups.value.map(group => group.heading))
        .toEqual(["Switch partnership", "Switch workspace"]);
      expect(labels(result)).toEqual(["Seller Central", "Vendor Central", "Tools"]);
    });

    it("keeps a section with a single entry and drops one left empty", () => {
      expect(sectioned().groups.value.map(group => group.id)).toContain("tools");

      const empty: WorkspaceContextSection = { ...TOOLS, items: [] };
      expect(sectioned({ sections: [PARTNERSHIPS, empty] }).groups.value.map(group => group.id))
        .toEqual(["partnership"]);
    });

    it("wins over a single list given alongside it", () => {
      expect(labels(sectioned({ items: ITEMS }))).not.toContain("Acme Corp");
    });
  });

  describe("permissions", () => {
    it("shows a gated section when the host grants it", () => {
      const canAccess = vi.fn(() => true);
      const result = sectioned({ canAccess: () => canAccess });
      expect(labels(result)).toContain("Tools");
      expect(canAccess).toHaveBeenCalledWith("admin");
    });

    it("hides a denied section, heading and entries", () => {
      const result = sectioned({ canAccess: () => () => false });
      expect(result.groups.value.map(group => group.heading)).toEqual(["Switch partnership"]);
      expect(labels(result)).not.toContain("Tools");
    });

    it("hides a denied entry and keeps the rest of its section", () => {
      const gated: WorkspaceContextSection = {
        ...PARTNERSHIPS,
        items: [
          { id: "seller", label: "Seller Central" },
          { id: "vendor", label: "Vendor Central", permission: "vc" },
        ],
      };
      expect(labels(sectioned({ sections: [gated], canAccess: () => () => false })))
        .toEqual(["Seller Central"]);
    });

    it("hides everything that names a permission when no check is supplied", () => {
      const result = sectioned({ canAccess: () => undefined });
      expect(result.groups.value.map(group => group.id)).toEqual(["partnership"]);
    });
  });

  describe("active entry", () => {
    it("marks one entry across all sections for the menu-wide id", () => {
      expect(active(sectioned({ activeId: "tools" }))).toEqual(["Tools"]);
    });

    it("lets a section's own id override the menu-wide one", () => {
      const own: WorkspaceContextSection = { ...PARTNERSHIPS, activeId: "vendor" };
      expect(active(sectioned({ sections: [own, TOOLS], activeId: "tools" })))
        .toEqual(["Vendor Central", "Tools"]);
    });

    it("lets a section opt out with null", () => {
      const none: WorkspaceContextSection = { ...PARTNERSHIPS, activeId: null };
      expect(active(sectioned({ sections: [none, TOOLS], activeId: "seller" }))).toEqual([]);
    });
  });

  describe("head", () => {
    it("shows the matched entry with its section's caption", () => {
      expect(sectioned({ activeId: "tools" }).head.value)
        .toEqual({ label: "Tools", tile: 2, caption: "Workspace" });
    });

    it("falls back to the menu caption when the section has none", () => {
      const bare: WorkspaceContextSection = { ...TOOLS, caption: undefined };
      expect(sectioned({ sections: [PARTNERSHIPS, bare], activeId: "tools" }).head.value.caption)
        .toBe("Organization");
    });

    it("shows the primary section's active entry when no menu-wide id is given", () => {
      const primary: WorkspaceContextSection = { ...PARTNERSHIPS, activeId: "vendor" };
      const result = sectioned({ sections: [TOOLS, primary], activeId: null });
      expect(result.activeLabel.value).toBe("Vendor Central");
      expect(result.head.value.caption).toBe("Partnership");
    });

    it("uses the first section when none is marked primary", () => {
      const unmarked: WorkspaceContextSection = { ...PARTNERSHIPS, primary: false };
      expect(sectioned({ sections: [unmarked, TOOLS], activeId: "unknown" }).activeLabel.value)
        .toBe("");

      const own: WorkspaceContextSection = { ...unmarked, activeId: "seller" };
      expect(sectioned({ sections: [own, TOOLS], activeId: "unknown" }).activeLabel.value)
        .toBe("Seller Central");
    });

    it("lets an explicit label override the looked-up one", () => {
      const result = sectioned({ activeId: "tools", activeLabel: "Custom" });
      expect(result.activeLabel.value).toBe("Custom");
      expect(result.headInitials.value).toBe("C");
    });

    it("gives the head the same tile index as the row of the same entry", () => {
      const result = sectioned({ activeId: "tools" });
      const row = result.groups.value.flatMap(group => group.entries).find(e => e.id === "tools");
      expect(row?.tile).toBe(result.head.value.tile);
    });
  });

  describe("initials", () => {
    it("falls back to the user's name with no label", () => {
      expect(resolve({ items: [], activeId: null }).headInitials.value).toBe("JD");
    });

    it("takes the user's displayName when given", () => {
      const user = { ...USER, displayName: "Max Power" };
      expect(resolve({ items: [], activeId: null, user }).headInitials.value).toBe("MP");
    });

    it("falls back to the user for a sectioned menu with no visible entry", () => {
      expect(sectioned({ sections: [], activeId: null }).headInitials.value).toBe("JD");
    });

    it("falls back to a question mark with neither a label nor a user", () => {
      expect(resolve({ items: [], activeId: null, user: null }).headInitials.value).toBe("?");
    });
  });
});
