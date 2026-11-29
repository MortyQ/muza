import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import VIcon from "../../../src/components/base/VIcon.vue";
import { FILE_TYPE_BY_EXTENSION } from "../../../src/components/media/constants";
import VFileTypeIcon from "../../../src/components/media/VFileTypeIcon.vue";

type Props = { filename: string } & Record<string, unknown>;

const render = (props: Props) => mount(VFileTypeIcon, { props });
const icon = (props: Props) =>
  render(props).findComponent(VIcon);
const tone = (props: Props) =>
  render(props).classes().find(c => c.startsWith("v-file-type-icon--"));

describe("VFileTypeIcon", () => {
  it.each([
    ["report.pdf", "lucide:file-text", "document"],
    ["sheet.xlsx", "lucide:file-spreadsheet", "spreadsheet"],
    ["photo.png", "lucide:file-image", "image"],
    ["clip.mp4", "lucide:file-video-camera", "video"],
    ["song.mp3", "lucide:file-audio", "audio"],
    ["bundle.zip", "lucide:file-archive", "archive"],
    ["data.json", "lucide:file-json", "data"],
    ["run.sh", "lucide:file-terminal", "script"],
    ["app.ts", "lucide:file-code", "code"],
  ])("picks the icon and tone for %s by extension", (filename, expected, family) => {
    expect(icon({ filename }).props("icon")).toBe(expected);
    expect(tone({ filename })).toBe(`v-file-type-icon--${family}`);
  });

  it("matches the extension case-insensitively", () => {
    expect(icon({ filename: "SCAN.PDF" }).props("icon")).toBe("lucide:file-text");
  });

  it("uses the last dot of a multi-dot name", () => {
    expect(icon({ filename: "backup.2024.tar.gz" }).props("icon")).toBe("lucide:file-archive");
  });

  it.each([
    ["file", "lucide:file", "generic"],
    ["image", "lucide:image", "image"],
    ["video", "lucide:video", "video"],
  ])("falls back to the %s kind for an unknown extension", (kind, expected, family) => {
    expect(icon({ filename: "notes.xyz", kind }).props("icon")).toBe(expected);
    expect(tone({ filename: "notes.xyz", kind })).toBe(`v-file-type-icon--${family}`);
  });

  it("falls back to the kind icon when there is no extension, defaulting to file", () => {
    expect(icon({ filename: "README" }).props("icon")).toBe("lucide:file");
    expect(icon({ filename: "README", kind: "image" }).props("icon")).toBe("lucide:image");
  });

  it("passes the size through, 24 by default", () => {
    expect(icon({ filename: "a.pdf" }).props("size")).toBe(24);
    expect(icon({ filename: "a.pdf", size: 40 }).props("size")).toBe(40);
  });

  it("maps every extension to a lucide icon", () => {
    const foreign = Object.values(FILE_TYPE_BY_EXTENSION).filter(c => !c.icon.startsWith("lucide:"));
    expect(foreign).toEqual([]);
  });
});
