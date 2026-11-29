export interface BulkListSummary {
  /** Identifiers in first-seen order, each once. Case-sensitive. */
  unique: string[]
  /** How many repeats were dropped. */
  duplicates: number
}

/** New line, comma, semicolon and tab. */
export const DEFAULT_BULK_SEPARATORS: ReadonlyArray<string> = ["\n", ",", ";", "\t"];

const SEPARATOR_NAMES: Readonly<Record<string, string>> = {
  "\n": "new line",
  "\t": "tab",
  ",": "comma",
  ";": "semicolon",
  "|": "pipe",
  "/": "slash",
  " ": "space",
};

/** An empty list, or one holding only empty strings, falls back to the default. */
const resolveSeparators = (separators?: ReadonlyArray<string>): ReadonlyArray<string> => {
  const usable = (separators ?? []).filter(entry => entry !== "");

  return usable.length > 0 ? usable : DEFAULT_BULK_SEPARATORS;
};

const escapeForClass = (char: string): string => char.replace(/[\\\]^\-[]/g, "\\$&");

/** Every character of every entry goes into one class, so `"\r\n"`-style entries still split. */
const toPattern = (separators?: ReadonlyArray<string>): RegExp => {
  const chars = resolveSeparators(separators).flatMap(entry => [...entry]);

  return new RegExp(`[${chars.map(escapeForClass).join("")}]`);
};

/** Windows line breaks count as one new line: `\r` is dropped before anything is split. */
const stripCarriageReturns = (text: string): string => text.replace(/\r/g, "");

/** Splits on the separators, trims and drops empties. Duplicates are kept. */
export const splitBulkList = (text: string, separators?: ReadonlyArray<string>): string[] =>
  stripCarriageReturns(text)
    .split(toPattern(separators))
    .map(part => part.trim())
    .filter(Boolean);

/** The identifiers in first-seen order with duplicates removed, and how many were dropped. */
export const parseBulkList = (
  text: string,
  separators?: ReadonlyArray<string>,
): BulkListSummary => {
  const items = splitBulkList(text, separators);
  const unique = [...new Set(items)];

  return { unique, duplicates: items.length - unique.length };
};

/** True when the text carries one of the separators. */
export const hasBulkSeparator = (text: string, separators?: ReadonlyArray<string>): boolean =>
  toPattern(separators).test(stripCarriageReturns(text));

const nameSeparator = (separator: string): string =>
  SEPARATOR_NAMES[separator] ?? `"${separator}"`;

/** "new line, comma, semicolon or tab" — the wording of the editor's hint. */
export const describeSeparators = (separators?: ReadonlyArray<string>): string => {
  const names = resolveSeparators(separators).map(nameSeparator);

  if (names.length === 1) return names[0];

  return `${names.slice(0, -1).join(", ")} or ${names[names.length - 1]}`;
};
