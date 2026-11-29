/**
 * Minimal validation interface compatible with Vuelidate.
 * Using our own type avoids importing @vuelidate/core just for the type.
 * Works with any validation library that exposes $error / $errors.
 */
export interface FieldValidation {
  $error: boolean
  $errors: Array<{ $message: string | unknown }>
  $dirty: boolean
  $invalid: boolean
  $pending: boolean
  $touch(): void
  $reset(): void
  /**
   * Vuelidate exposes every rule of a field as a key on its state, so a `required` rule appears
   * here. Its presence is all a field reads: it draws the required marker (`isFieldRequired`).
   */
  required?: unknown
}
