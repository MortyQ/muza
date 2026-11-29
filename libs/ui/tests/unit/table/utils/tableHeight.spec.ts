import { describe, expect, it } from "vitest";

import {
  TABLE_PAGINATION_HEIGHT,
  TABLE_TOOLBAR_HEIGHT,
  tableHeight,
} from "../../../../src/components/table/utils/tableHeight";

/**
 * Ported from so-platform core (`tests/unit/utils/tableHeight.spec.ts`). The two
 * constants are measured against the rendered chrome in the browser project
 * (`VTable.layout.spec.ts`); here only the arithmetic is pinned.
 */

describe("tableHeight", () => {
  it("adds the toolbar row to the offset", () => {
    expect(tableHeight(182, { toolbar: true })).toBe(
      `calc(100vh - ${182 + TABLE_TOOLBAR_HEIGHT}px)`,
    );
  });

  it("adds both the toolbar and the pagination bar", () => {
    expect(tableHeight(182, { toolbar: true, pagination: true })).toBe(
      `calc(100vh - ${182 + TABLE_TOOLBAR_HEIGHT + TABLE_PAGINATION_HEIGHT}px)`,
    );
  });

  it("fills the whole viewport by default", () => {
    expect(tableHeight()).toBe("100vh");
  });

  it("subtracts a px offset from the viewport height", () => {
    expect(tableHeight(198)).toBe("calc(100vh - 198px)");
  });

  it("adds the pagination bar to the offset", () => {
    expect(tableHeight(198, { pagination: true })).toBe(
      `calc(100vh - ${198 + TABLE_PAGINATION_HEIGHT}px)`,
    );
  });

  it("takes the same total space with or without pagination once the bar is budgeted", () => {
    expect(tableHeight(245 - TABLE_PAGINATION_HEIGHT, { pagination: true })).toBe(tableHeight(245));
  });

  it("accepts a custom vh", () => {
    expect(tableHeight(100, { vh: 80 })).toBe("calc(80vh - 100px)");
  });

  it("combines a custom vh with pagination", () => {
    expect(tableHeight(100, { vh: 80, pagination: true })).toBe(
      `calc(80vh - ${100 + TABLE_PAGINATION_HEIGHT}px)`,
    );
  });

  it("returns a plain vh when nothing is subtracted", () => {
    expect(tableHeight(0, { vh: 80 })).toBe("80vh");
  });

  it("returns only the bar when the offset is 0 and the table is paged", () => {
    expect(tableHeight(0, { pagination: true })).toBe(
      `calc(100vh - ${TABLE_PAGINATION_HEIGHT}px)`,
    );
  });

  it("treats a negative offset as none", () => {
    expect(tableHeight(-20)).toBe("100vh");
  });
});
