import { describe, expectTypeOf, it } from "vitest";

import type {
  FilterKey,
  FilterPopoverGroup,
} from "../../src/components/inputs/VFilterPopover.types";

/**
 * VFilterPopover's key typing (openspec: ui-filter-popover, "Groups are config"). Compile-time
 * only: `@ts-expect-error` turns red when a line stops being an error.
 */

interface Filters {
  status: "active" | "inactive"
  months: number
  tags: string[]
  brand: { id: string }
}

describe("FilterKey", () => {
  it("accepts the keys that hold a string or a number", () => {
    expectTypeOf<FilterKey<Filters>>().toEqualTypeOf<"status" | "months">();
  });

  it("rejects a key that holds an array or an object, and a key that does not exist", () => {
    // @ts-expect-error — `tags` holds an array
    const tags: FilterKey<Filters> = "tags";
    // @ts-expect-error — `brand` holds an object
    const brand: FilterKey<Filters> = "brand";
    // @ts-expect-error — no such key
    const typo: FilterKey<Filters> = "statuss";

    expectTypeOf([tags, brand, typo]).not.toBeAny();
  });

  it("types a group's key", () => {
    const group: FilterPopoverGroup<FilterKey<Filters>> = {
      key: "status",
      title: "Status",
      options: [],
      defaultValue: "active",
    };
    // @ts-expect-error — a group over an array key
    const bad: FilterPopoverGroup<FilterKey<Filters>> = { ...group, key: "tags" };

    expectTypeOf(group.key).toEqualTypeOf<"status" | "months">();
    expectTypeOf(bad).not.toBeAny();
  });
});
