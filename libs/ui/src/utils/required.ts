import type { FieldValidation } from "../types/validation";

/**
 * Whether a field draws its required marker and sets `aria-required`.
 *
 * - `required === true` shows it.
 * - `required === false` hides it: the escape hatch for a conditional rule.
 * - Left unset it is inferred from a `required` rule on the field's `validation`.
 */
export const isFieldRequired = (
  required: boolean | undefined,
  validation: FieldValidation | undefined,
): boolean => required ?? (validation !== undefined && "required" in validation);
