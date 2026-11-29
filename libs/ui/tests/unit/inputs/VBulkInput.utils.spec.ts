import { describe, expect, it } from "vitest";

import {
  DEFAULT_BULK_SEPARATORS,
  describeSeparators,
  hasBulkSeparator,
  parseBulkList,
  splitBulkList,
} from "../../../src/components/inputs/VBulkInput.utils";

describe("splitBulkList", () => {
  it("splits on commas, semicolons and new lines, trimming and dropping empties", () => {
    expect(splitBulkList("A1, B2;C3\nD4\r\n E5 ,, ;")).toEqual(["A1", "B2", "C3", "D4", "E5"]);
  });

  it("splits on tabs by default, as a spreadsheet row arrives", () => {
    expect(splitBulkList("A1\tA2\tA3")).toEqual(["A1", "A2", "A3"]);
  });

  it("counts a Windows line break once", () => {
    expect(splitBulkList("A1\r\nA2")).toEqual(["A1", "A2"]);
  });

  it("keeps duplicates", () => {
    expect(splitBulkList("A1,A1")).toEqual(["A1", "A1"]);
  });

  it("returns nothing for blank text", () => {
    expect(splitBulkList("  \n ; ,")).toEqual([]);
  });

  it("splits only on the given separators", () => {
    expect(splitBulkList("A,1|A2|A3", ["|"])).toEqual(["A,1", "A2", "A3"]);
  });

  it("falls back to the default for an empty separators list", () => {
    expect(splitBulkList("A1,A2\nA3", [])).toEqual(["A1", "A2", "A3"]);
  });

  it.each([["]"], ["^"], ["-"], ["\\"], ["["]])("treats %j as a literal separator", (char) => {
    expect(splitBulkList(`a${char}b`, [char])).toEqual(["a", "b"]);
  });
});

describe("parseBulkList", () => {
  it("keeps first-seen order and counts the repeats", () => {
    expect(parseBulkList("B2\nA1\nB2\nB2")).toEqual({ unique: ["B2", "A1"], duplicates: 2 });
  });

  it("reports 248 pasted, 3 repeated as 245 unique and 3 duplicates", () => {
    const unique = Array.from({ length: 245 }, (_, index) => `SKU-${index}`);
    const pasted = [...unique, unique[0], unique[1], unique[2]];

    expect(pasted).toHaveLength(248);

    const summary = parseBulkList(pasted.join("\n"));

    expect(summary.unique).toHaveLength(245);
    expect(summary.duplicates).toBe(3);
  });

  it("summarises mixed separators", () => {
    expect(parseBulkList("A1, A2\nA1;A3")).toEqual({ unique: ["A1", "A2", "A3"], duplicates: 1 });
  });

  it("returns no ids and no duplicates for empty, whitespace and separator-only text", () => {
    expect(parseBulkList("")).toEqual({ unique: [], duplicates: 0 });
    expect(parseBulkList(" \n ;, \r\n")).toEqual({ unique: [], duplicates: 0 });
  });

  it("ignores trailing separators and mixed separators", () => {
    expect(parseBulkList("A1;B2,\nC3,,;")).toEqual({ unique: ["A1", "B2", "C3"], duplicates: 0 });
  });

  it("treats case-only differences as different and counts trimmed repeats as duplicates", () => {
    expect(parseBulkList("a1,A1")).toEqual({ unique: ["a1", "A1"], duplicates: 0 });
    expect(parseBulkList("A1, A1 ,A1")).toEqual({ unique: ["A1"], duplicates: 2 });
  });

  it("honours custom separators", () => {
    expect(parseBulkList("A1|A2|A1", ["|"])).toEqual({ unique: ["A1", "A2"], duplicates: 1 });
  });
});

describe("hasBulkSeparator", () => {
  it.each([["a,b"], ["a;b"], ["a\nb"], ["a\r\nb"], ["a\tb"], [","]])("is true for %j", (text) => {
    expect(hasBulkSeparator(text)).toBe(true);
  });

  it("is false for a single identifier, an empty string and spaces only", () => {
    expect(hasBulkSeparator("B0ABC123")).toBe(false);
    expect(hasBulkSeparator("")).toBe(false);
    expect(hasBulkSeparator("  ")).toBe(false);
  });

  it("looks only for the given separators", () => {
    expect(hasBulkSeparator("a,b", ["|"])).toBe(false);
    expect(hasBulkSeparator("a|b", ["|"])).toBe(true);
  });
});

describe("describeSeparators", () => {
  it("names the default separators", () => {
    expect(describeSeparators()).toBe("new line, comma, semicolon or tab");
    expect(describeSeparators(DEFAULT_BULK_SEPARATORS)).toBe("new line, comma, semicolon or tab");
  });

  it("falls back to the default for an empty list", () => {
    expect(describeSeparators([])).toBe("new line, comma, semicolon or tab");
  });

  it("names the known characters and quotes an unknown one", () => {
    expect(describeSeparators(["|"])).toBe("pipe");
    expect(describeSeparators(["|", "/"])).toBe("pipe or slash");
    expect(describeSeparators([" ", "#"])).toBe("space or \"#\"");
  });
});
