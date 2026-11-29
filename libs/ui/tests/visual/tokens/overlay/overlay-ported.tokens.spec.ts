import { nextTick } from "vue";

import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-vue";

import VActionMenu from "../../../../src/components/overlay/VActionMenu.vue";
import VBulkActionBar from "../../../../src/components/overlay/VBulkActionBar.vue";
import VLightbox from "../../../../src/components/overlay/VLightbox.vue";
import { applyTheme, THEME_CASES } from "../../../setup/theme";
import { tokenAsColor, tokenAsValue } from "../../../setup/tokens";

const settle = async () => {
  await nextTick();
  await new Promise(resolve => requestAnimationFrame(() => resolve(null)));
  await new Promise(resolve => setTimeout(resolve, 30));
};

const inBody = (selector: string): HTMLElement => {
  const el = document.body.querySelector<HTMLElement>(selector);
  if (!el) throw new Error(`${selector} not rendered`);
  return el;
};

describe.each(THEME_CASES)("VActionMenu tokens — %s theme", (theme) => {
  const openMenu = async () => {
    await applyTheme(theme);
    const screen = render(VActionMenu, {
      props: {
        placement: "bottom-left",
        items: [
          { label: "Edit", icon: "lucide:pencil", onSelect: () => {} },
          { label: "Delete", icon: "lucide:trash", variant: "danger", onSelect: () => {} },
        ],
      },
    });
    screen.container.querySelector<HTMLElement>(".v-action-menu__trigger")?.click();
    await settle();
    const items = Array.from(document.body.querySelectorAll<HTMLElement>(".v-action-menu__item"));
    const [edit, remove] = items;
    if (!edit || !remove) throw new Error("items not rendered");
    return { menu: inBody(".v-action-menu"), edit, remove };
  };

  it("draws the floating chrome on the menu itself, and nothing on VFloating's wrapper", async () => {
    const { menu } = await openMenu();
    const style = getComputedStyle(menu);
    expect(style.borderTopColor).toBe(tokenAsColor("--ui-border"));
    expect(style.borderTopLeftRadius).toBe(tokenAsValue("border-radius", "--ui-radius-lg"));
    expect(style.boxShadow).toBe(tokenAsValue("box-shadow", "--ui-shadow-lg"));
    expect(style.paddingTop).toBe(tokenAsValue("padding-top", "--ui-space-2xs"));
    expect(style.backgroundColor).toBe(tokenAsColor("--ui-surface-overlay"));

    const wrapper = inBody(".v-action-menu__floating");
    expect(getComputedStyle(wrapper).paddingTop).toBe("0px");
    expect(getComputedStyle(wrapper).backgroundColor).toBe("rgba(0, 0, 0, 0)");
  });

  it("highlights the focused item on the hover surface, and a danger item on its tint", async () => {
    const { edit, remove } = await openMenu();

    edit.focus();
    expect(getComputedStyle(edit).backgroundColor).toBe(tokenAsColor("--ui-surface-hover"));
    expect(getComputedStyle(edit).color).toBe(tokenAsColor("--ui-foreground"));

    remove.focus();
    expect(getComputedStyle(remove).color).toBe(tokenAsColor("--ui-danger"));
    expect(getComputedStyle(remove).backgroundColor).toBe(tokenAsColor("--ui-danger-subtle"));
  });
});

describe.each(THEME_CASES)("VLightbox tokens — %s theme", (theme) => {
  it("puts the caption in the media foreground on the media scrim", async () => {
    await applyTheme(theme);
    render(VLightbox, { props: { open: true, src: "data:image/gif;base64,R0lGODlhAQABAAAAACw=", title: "Cat" } });
    await settle();

    const backdrop = inBody(".v-lightbox");
    expect(getComputedStyle(backdrop).backgroundColor).toBe(tokenAsColor("--ui-media-scrim"));
    expect(getComputedStyle(inBody(".v-lightbox__caption")).color)
      .toBe(tokenAsColor("--ui-media-foreground"));
    expect(getComputedStyle(inBody(".v-lightbox__close")).color)
      .toBe(tokenAsColor("--ui-media-foreground"));
  });
});

describe.each(THEME_CASES)("VBulkActionBar tokens — %s theme", (theme) => {
  it("floats on the overlay surface with the floating elevation", async () => {
    await applyTheme(theme);
    render(VBulkActionBar, { props: { modelValue: [1, 2] } });
    await settle();

    const style = getComputedStyle(inBody(".v-bulk-action-bar"));
    expect(style.backgroundColor).toBe(tokenAsColor("--ui-surface-overlay"));
    expect(style.borderTopColor).toBe(tokenAsColor("--ui-border"));
    expect(style.borderTopLeftRadius).toBe(tokenAsValue("border-radius", "--ui-radius-xl"));
    expect(style.boxShadow).toBe(tokenAsValue("box-shadow", "--ui-shadow-lg"));

    const badge = getComputedStyle(inBody(".v-bulk-action-bar__badge"));
    expect(badge.backgroundColor).toBe(tokenAsColor("--ui-primary"));
    expect(badge.color).toBe(tokenAsColor("--ui-primary-foreground"));
  });
});
