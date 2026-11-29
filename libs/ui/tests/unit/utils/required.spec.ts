import { describe, expect, it } from "vitest";

import type { FieldValidation } from "../../../src/types/validation";
import { isFieldRequired } from "../../../src/utils/required";

const validation = (rules: Record<string, unknown> = {}): FieldValidation => ({
  $error: false,
  $errors: [],
  $dirty: false,
  $invalid: false,
  $pending: false,
  $touch: () => undefined,
  $reset: () => undefined,
  ...rules,
});

describe("isFieldRequired", () => {
  it("is true when set explicitly, with or without a rule", () => {
    expect(isFieldRequired(true, undefined)).toBe(true);
    expect(isFieldRequired(true, validation())).toBe(true);
  });

  it("lets an explicit false win over a required rule", () => {
    expect(isFieldRequired(false, validation({ required: { $invalid: true } }))).toBe(false);
  });

  it("infers it from a required rule on the validation", () => {
    expect(isFieldRequired(undefined, validation({ required: { $invalid: true } }))).toBe(true);
  });

  it("does not infer it from other rules", () => {
    expect(isFieldRequired(undefined, validation({ minLength: { $invalid: false } }))).toBe(false);
  });

  it("is false with no validation and no prop", () => {
    expect(isFieldRequired(undefined, undefined)).toBe(false);
  });
});
