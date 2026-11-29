import { describe, expect, it } from "vitest";

import { WORKSPACE_TILE_TONES } from "../../../src/components/navigation-sidebar/constants";

describe("WORKSPACE_TILE_TONES", () => {
  it("is the identity palette in its fixed order", () => {
    // The order is what a tile index maps onto: reordering it recolours every workspace.
    expect(WORKSPACE_TILE_TONES).toEqual(["primary", "success", "warning"]);
  });
});
