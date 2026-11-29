/**
 * Identity palette of the workspace tiles, cycled by a tile's index. Identity colour like the
 * avatar palette, so the accent here is outside the three accent roles on purpose.
 */
export const WORKSPACE_TILE_TONES = ["primary", "success", "warning"] as const;

export type WorkspaceTileTone = typeof WORKSPACE_TILE_TONES[number];
