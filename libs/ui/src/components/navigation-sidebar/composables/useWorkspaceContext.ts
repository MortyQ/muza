import { computed, toValue } from "vue";

import { formatInitials } from "@muzakit/utils";

import type {
  UseWorkspaceContextOptions,
  UseWorkspaceContextReturn,
  WorkspaceContextGroup,
  WorkspaceContextHead,
} from "../types/workspaceContext";

/**
 * Resolves what `VWorkspaceContext` draws: both data formats become one list of groups, filtered
 * by permission, with a tile index per visible entry and the head the trigger and the menu share.
 * Pure derivation — no side effects, so it runs in an `effectScope` as well as in a component.
 */
export const useWorkspaceContext = (
  options: UseWorkspaceContextOptions,
): UseWorkspaceContextReturn => {
  const isGranted = (permission: string | undefined): boolean =>
    permission === undefined || options.canAccess()?.(permission) === true;

  const groups = computed<ReadonlyArray<WorkspaceContextGroup>>(() => {
    const sections = toValue(options.sections);
    const activeId = toValue(options.activeId);

    if (sections === undefined) {
      const list = toValue(options.items) ?? [];
      if (list.length < 2) return [];

      return [{
        id: "",
        heading: toValue(options.switchHeading),
        variant: "switch",
        caption: undefined,
        primary: true,
        entries: list.map((item, tile) => ({
          id: item.id,
          label: item.label,
          tile,
          active: item.id === activeId,
        })),
      }];
    }

    let tile = 0;
    const result: WorkspaceContextGroup[] = [];

    for (const section of sections) {
      if (!isGranted(section.permission)) continue;

      const visible = section.items.filter(item => isGranted(item.permission));
      if (visible.length === 0) continue;

      // A section-level id, an explicit null included, overrides the menu-wide one
      const sectionActiveId = section.activeId !== undefined ? section.activeId : activeId;

      result.push({
        id: section.id,
        heading: section.heading,
        variant: section.variant,
        caption: section.caption,
        primary: section.primary === true,
        entries: visible.map(item => ({
          id: item.id,
          label: item.label,
          tile: tile++,
          active: item.id === sectionActiveId,
        })),
      });
    }

    return result;
  });

  const head = computed<WorkspaceContextHead>(() => {
    const caption = toValue(options.caption);
    const activeId = toValue(options.activeId);

    if (toValue(options.sections) === undefined) {
      const list = toValue(options.items) ?? [];
      const index = list.findIndex(item => item.id === activeId);
      const tile = index >= 0 ? index : 0;
      return { label: list[tile]?.label ?? "", tile, caption };
    }

    if (activeId !== null) {
      for (const group of groups.value) {
        const entry = group.entries.find(candidate => candidate.id === activeId);
        if (entry) {
          return { label: entry.label, tile: entry.tile, caption: group.caption ?? caption };
        }
      }
    }

    const primary = groups.value.find(group => group.primary) ?? groups.value[0];
    const entry = primary?.entries.find(candidate => candidate.active);

    return {
      label: entry?.label ?? "",
      tile: entry?.tile ?? 0,
      caption: primary?.caption ?? caption,
    };
  });

  const activeLabel = computed<string>(() => toValue(options.activeLabel) ?? head.value.label);

  // Nothing to name (no workspace to pick and no active entry): the head shows who is signed in
  const headInitials = computed<string>(() => {
    const user = toValue(options.user);
    return formatInitials(activeLabel.value)
      || formatInitials(user?.displayName ?? user?.name ?? "")
      || "?";
  });

  return { groups, head, activeLabel, headInitials };
};
