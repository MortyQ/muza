import { nextTick } from "vue";

import { beforeEach, describe, expect, it } from "vitest";
import { render } from "vitest-browser-vue";

import VDrawer from "../../../../src/components/overlay/VDrawer.vue";
import VModal from "../../../../src/components/overlay/VModal.vue";
import { useModalRegisterer } from "../../../../src/composables/useModalRegister";
import { applyTheme, THEME_CASES } from "../../../setup/theme";
import { tokenAsColor, tokenAsValue } from "../../../setup/tokens";

/**
 * Two header additions: VModal's description line and VDrawer's pinned subheader. Both dialogs
 * are teleported to <body>, so everything is queried from the document.
 */
beforeEach(() => {
  useModalRegisterer().modals.value.clear();
});

const openDialog = async (id: string) => {
  useModalRegisterer().open(id);
  await nextTick();
  await nextTick();
};

describe.each(THEME_CASES)("VModal description — %s theme", (theme) => {
  it("reads the secondary text step under the title", async () => {
    await applyTheme(theme);
    render(VModal, { props: { id: "m-desc", title: "Delete", description: "Cannot be undone" } });
    await openDialog("m-desc");

    const description = document.body.querySelector<HTMLElement>(".v-modal__description");
    if (!description) throw new Error("the description is not rendered");
    const style = getComputedStyle(description);
    expect(style.color).toBe(tokenAsColor("--ui-foreground-secondary"));
    expect(style.fontSize).toBe(tokenAsValue("font-size", "--ui-text-base"));
    expect(style.marginTop).toBe(tokenAsValue("margin-top", "--ui-space-2xs"));
  });
});

describe.each(THEME_CASES)("VDrawer subheader — %s theme", (theme) => {
  const renderDrawer = async (withSub: boolean) => {
    await applyTheme(theme);
    const id = `d-${withSub}`;
    render(VDrawer, {
      props: { id, title: "Products" },
      slots: {
        ...(withSub ? { subheader: "<input class='search' placeholder='Search' />" } : {}),
        default: "<div style='height: 3000px'>Long body</div>",
      },
    });
    await openDialog(id);
    const find = (selector: string) => document.body.querySelector<HTMLElement>(selector);
    return { find };
  };

  it("moves the header's divider under the subheader: one line, the header's token", async () => {
    const { find } = await renderDrawer(true);
    const header = find(".v-drawer__header")!;
    const sub = find(".v-drawer__subheader")!;
    expect(getComputedStyle(header).borderBottomWidth).toBe("0px");
    expect(getComputedStyle(sub).borderBottomWidth).toBe("1px");
    expect(getComputedStyle(sub).borderBottomColor).toBe(tokenAsColor("--ui-border"));
    expect(getComputedStyle(sub).paddingLeft).toBe(tokenAsValue("padding-left", "--ui-space-xl"));
  });

  it("keeps the header's divider without a subheader", async () => {
    const { find } = await renderDrawer(false);
    const header = find(".v-drawer__header")!;
    expect(getComputedStyle(header).borderBottomWidth).toBe("1px");
    expect(getComputedStyle(header).borderBottomColor).toBe(tokenAsColor("--ui-border"));
  });

  it("leaves the subheader in place while the content scrolls under it", async () => {
    const { find } = await renderDrawer(true);
    const sub = find(".v-drawer__subheader")!;
    const content = find(".v-drawer__content")!;
    const before = sub.getBoundingClientRect().top;

    content.scrollTop = 500;
    await new Promise(resolve => requestAnimationFrame(resolve));
    expect(content.scrollTop).toBeGreaterThan(0);
    expect(sub.getBoundingClientRect().top).toBe(before);
    expect(content.getBoundingClientRect().top)
      .toBeGreaterThanOrEqual(sub.getBoundingClientRect().bottom - 0.5);
  });
});
