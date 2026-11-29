import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import WorkspaceContextTile from "../../../src/components/navigation-sidebar/components/workspace-context/WorkspaceContextTile.vue";

const render = (props: { initials: string, tile: number, size?: "sm" | "md" | "lg" }) =>
  mount(WorkspaceContextTile, { props });

describe("WorkspaceContextTile", () => {
  it("shows the initials it is given", () => {
    expect(render({ initials: "AC", tile: 0 }).text()).toBe("AC");
  });

  it("defaults to the md size", () => {
    expect(render({ initials: "A", tile: 0 }).classes()).toContain("v-workspace-context__tile--md");
  });

  it.each(["sm", "lg"] as const)("takes the %s size", (size) => {
    expect(render({ initials: "A", tile: 0, size }).classes())
      .toContain(`v-workspace-context__tile--${size}`);
  });

  it.each([
    [0, "primary"],
    [1, "success"],
    [2, "warning"],
    [3, "primary"],
    [7, "success"],
  ])("tile %i takes the %s tone, cycling the palette", (tile, tone) => {
    expect(render({ initials: "A", tile }).classes()).toContain(`v-workspace-context__tile--${tone}`);
  });
});
