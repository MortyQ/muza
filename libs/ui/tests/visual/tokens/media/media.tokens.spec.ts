import { nextTick } from "vue";

import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-vue";

import { FILE_TYPE_TONES } from "../../../../src/components/media/constants";
import VFileCard from "../../../../src/components/media/VFileCard.vue";
import VFileTypeIcon from "../../../../src/components/media/VFileTypeIcon.vue";
import { applyTheme, THEME_CASES } from "../../../setup/theme";
import { tokenAsColor } from "../../../setup/tokens";

/** The colour each file family is drawn in. No hue of its own: status and foreground tokens. */
const TONE_TOKEN = {
  document: "--ui-info",
  spreadsheet: "--ui-success",
  image: "--ui-primary",
  video: "--ui-danger",
  audio: "--ui-warning",
  archive: "--ui-foreground-muted",
  code: "--ui-foreground-secondary",
  data: "--ui-foreground-muted",
  script: "--ui-foreground-secondary",
  generic: "--ui-foreground-muted",
} as const;

const SAMPLE = {
  document: "a.pdf",
  spreadsheet: "a.xlsx",
  image: "a.png",
  video: "a.mp4",
  audio: "a.mp3",
  archive: "a.zip",
  code: "a.ts",
  data: "a.json",
  script: "a.sh",
  generic: "a.unknownext",
} as const;

describe.each(THEME_CASES)("VFileTypeIcon tokens — %s theme", (theme) => {
  it.each(FILE_TYPE_TONES)("draws the %s family in its token", async (tone) => {
    await applyTheme(theme);
    const screen = render(VFileTypeIcon, { props: { filename: SAMPLE[tone] } });
    const icon = screen.container.querySelector(`.v-file-type-icon--${tone}`);
    if (!icon) throw new Error(`no ${tone} icon`);

    expect(getComputedStyle(icon).color).toBe(tokenAsColor(TONE_TOKEN[tone]));
  });
});

describe("VFileCard media controls", () => {
  const PIXEL = "data:image/gif;base64,R0lGODlhAQABAAAAACw=";

  const controls = async (theme: "light" | "dark") => {
    await applyTheme(theme);
    const screen = render(VFileCard, {
      props: {
        name: "Cat",
        kind: "image",
        previewUrl: PIXEL,
        selectable: true,
        private: true,
        typeLabel: "Photo",
        linkUrl: "/l",
      },
    });
    await nextTick();
    const pick = (selector: string): CSSStyleDeclaration => {
      const el = screen.container.querySelector(selector);
      if (!el) throw new Error(`${selector} not rendered`);
      return getComputedStyle(el);
    };
    return {
      scrim: pick(".v-file-card__overlay").backgroundColor,
      action: pick(".v-file-card__action").color,
      box: pick(".v-file-card__checkbox-box").backgroundColor,
      boxEdge: pick(".v-file-card__checkbox-box").borderTopColor,
      chip: [pick(".v-file-card__chip").backgroundColor, pick(".v-file-card__chip").color],
      lock: [pick(".v-file-card__private").backgroundColor, pick(".v-file-card__private").color],
    };
  };

  it.each(THEME_CASES)("read the media pair — %s theme", async (theme) => {
    const c = await controls(theme);
    const scrim = tokenAsColor("--ui-media-scrim");
    const fg = tokenAsColor("--ui-media-foreground");

    expect(c.scrim).toBe(scrim);
    expect(c.action).toBe(fg);
    expect(c.box).toBe(scrim);
    expect(c.boxEdge).toBe(fg);
    expect(c.chip).toEqual([scrim, fg]);
    expect(c.lock).toEqual([scrim, fg]);
  });

  it("are the same colours in both themes", async () => {
    const light = await controls("light");
    const dark = await controls("dark");
    expect(dark).toEqual(light);
  });
});
