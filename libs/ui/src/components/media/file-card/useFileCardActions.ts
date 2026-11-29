import { computed, type ComputedRef, type MaybeRefOrGetter, toValue } from "vue";

import { useToast } from "../../../composables/useToast";
import type { ActionMenuItem } from "../../overlay/VActionMenu.types";
import type { FileCardAction, FileCardKind } from "../types";

export interface UseFileCardActionsOptions {
  kind: MaybeRefOrGetter<FileCardKind>
  previewUrl: MaybeRefOrGetter<string | null>
  linkUrl: MaybeRefOrGetter<string | null>
  expandable: MaybeRefOrGetter<boolean>
  actions: MaybeRefOrGetter<ReadonlyArray<FileCardAction>>
  /** What the built-in "View full size" / "Play video" does. */
  openLightbox: () => void
}

export interface UseFileCardActionsReturn {
  /** An image or video with a preview, and expanding allowed. */
  canExpand: ComputedRef<boolean>
  overlayActions: ComputedRef<FileCardAction[]>
  menuItems: ComputedRef<ActionMenuItem[]>
  lightboxActions: ComputedRef<FileCardAction[]>
}

/**
 * The card's action list: the built-ins around the caller's actions, then the subset each place
 * shows. "View full size" (or "Play video") comes first and "Copy link" last; the menu puts
 * destructive items last whatever order they arrive in.
 */
export const useFileCardActions = (
  options: UseFileCardActionsOptions,
): UseFileCardActionsReturn => {
  const { success, error } = useToast();

  const canExpand = computed<boolean>(() =>
    toValue(options.expandable) && toValue(options.kind) !== "file" && !!toValue(options.previewUrl));

  const fullSizeAction = computed<FileCardAction | null>(() => {
    if (!canExpand.value) return null;
    const isVideo = toValue(options.kind) === "video";
    return {
      id: "view-full-size",
      label: isVideo ? "Play video" : "View full size",
      icon: isVideo ? "lucide:play" : "lucide:maximize-2",
      overlay: true,
      onSelect: options.openLightbox,
    };
  });

  const copyLink = (url: string) => {
    navigator.clipboard.writeText(url).then(
      () => success("Link copied to clipboard"),
      () => error("Couldn't copy the link"),
    );
  };

  const copyLinkAction = computed<FileCardAction | null>(() => {
    const url = toValue(options.linkUrl);
    if (!url) return null;
    return {
      id: "copy-link",
      label: "Copy link",
      icon: "lucide:link",
      overlay: true,
      lightbox: true,
      onSelect: () => copyLink(url),
    };
  });

  const allActions = computed<FileCardAction[]>(() => [
    ...(fullSizeAction.value ? [fullSizeAction.value] : []),
    ...toValue(options.actions),
    ...(copyLinkAction.value ? [copyLinkAction.value] : []),
  ]);

  const overlayActions = computed<FileCardAction[]>(() => allActions.value.filter(a => a.overlay));
  const lightboxActions = computed<FileCardAction[]>(() =>
    allActions.value.filter(a => a.lightbox));

  const menuItems = computed<ActionMenuItem[]>(() => {
    const items = allActions.value.filter(a => a.menu ?? true);
    const toItem = ({ id, label, icon, variant, onSelect }: FileCardAction): ActionMenuItem =>
      ({ id, label, icon, variant, onSelect });

    return [
      ...items.filter(a => a.variant !== "danger"),
      ...items.filter(a => a.variant === "danger"),
    ].map(toItem);
  });

  return { canExpand, overlayActions, menuItems, lightboxActions };
};
