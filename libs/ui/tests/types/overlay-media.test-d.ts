import { describe, expectTypeOf, it } from "vitest";

import type { FileCardAction, FileCardActionVariant, FileCardKind } from "../../src/components/media/types";
import type { ActionMenuItem, ActionMenuVariant } from "../../src/components/overlay/VActionMenu.types";

/**
 * The public shapes of VActionMenu and VFileCard, ported from core's type specs. An unused
 * `@ts-expect-error` fails the check, so each rejection stays a rejection.
 */

describe("ActionMenuVariant", () => {
  it("accepts the six variants only", () => {
    expectTypeOf<ActionMenuVariant>()
      .toEqualTypeOf<"default" | "primary" | "positive" | "warning" | "danger" | "ghost">();
    // @ts-expect-error — not a variant
    const bad: ActionMenuVariant = "info";
    void bad;
  });
});

describe("ActionMenuItem", () => {
  it("needs label, icon and onSelect; id and variant are optional", () => {
    const item: ActionMenuItem = { label: "Edit", icon: "lucide:pencil", onSelect: () => {} };
    expectTypeOf(item.id).toEqualTypeOf<string | undefined>();
    // @ts-expect-error — icon is required
    const bad: ActionMenuItem = { label: "Edit", onSelect: () => {} };
    void bad;
  });
});

describe("FileCardKind", () => {
  it("accepts image, video and file only", () => {
    expectTypeOf<FileCardKind>().toEqualTypeOf<"image" | "video" | "file">();
    // @ts-expect-error — not a kind
    const bad: FileCardKind = "audio";
    void bad;
  });
});

describe("FileCardActionVariant", () => {
  it("accepts the four variants only", () => {
    expectTypeOf<FileCardActionVariant>().toEqualTypeOf<"default" | "primary" | "warning" | "danger">();
    // @ts-expect-error — not a variant
    const bad: FileCardActionVariant = "ghost";
    void bad;
  });

  it("fits where a menu item variant is expected", () => {
    expectTypeOf<FileCardActionVariant>().toMatchTypeOf<ActionMenuVariant>();
  });
});

describe("FileCardAction", () => {
  it("needs id, label, icon and onSelect; the placement flags are optional", () => {
    const action: FileCardAction = { id: "dl", label: "Download", icon: "lucide:download", onSelect: () => {} };
    expectTypeOf(action.overlay).toEqualTypeOf<boolean | undefined>();
    // @ts-expect-error — onSelect is required
    const bad: FileCardAction = { id: "dl", label: "Download", icon: "lucide:download" };
    void bad;
  });
});
