import type { ComponentPropsOf, KeyProp, KeyPropFor } from "../types";

/**
 * Key props with the names checked against the component's own props: a prop that is renamed or
 * removed in `@muzakit/ui` fails `vue-tsc` here instead of leaving the guide describing it.
 * Types, defaults and descriptions are hand-written text and are not checked.
 *
 * `component` is read only for its type.
 */
export const defineKeyProps = <C>(
  component: C,
  props: ReadonlyArray<KeyPropFor<Extract<keyof ComponentPropsOf<C>, string>>>,
): KeyProp[] => {
  void component;
  return props.map(prop => ({ ...prop }));
};
