import { ref, computed, type ComputedRef, type Ref } from "vue";

import { RESPONSIVE_COLUMN_CONFIG } from "../../../utils/viewport";
import type { Column, ResizeState } from "../types";

const {
  MIN_COLUMN_WIDTH,
  DEFAULT_MIN_WIDTH,
  DEFAULT_COLUMN_WIDTH,
} = RESPONSIVE_COLUMN_CONFIG;

export interface UseColumnResizeReturn {
  gridTemplateColumns: ComputedRef<string>
  getGridTemplateWithCheckbox: (checkboxWidth?: string) => string
  resizedWidths: Ref<Map<string, number>>
  isResizing: ComputedRef<boolean>
  isColumnResizable: (column: Column) => boolean
  startResize: (columnKey: string, event: MouseEvent) => void
  autoFitColumn: (columnKey: string) => void
  getColumnWidth: (columnKey: string) => number | string
  resetWidths: () => void
}

export function useColumnResize(columns: Ref<Column[]>): UseColumnResizeReturn {
  // Store ONLY manually resized column widths (in px)
  const resizedWidths = ref<Map<string, number>>(new Map());

  // Resizing state
  const resizeState = ref<ResizeState>({
    isResizing: false,
    columnKey: null,
    startX: 0,
    startWidth: 0,
  });

  // rAF throttling for mousemove — collapses every move within a frame into a
  // single (columnKey, width) commit to resizedWidths.
  let resizeRafId: number | null = null;
  let pendingColumnKey: string | null = null;
  let pendingWidth = 0;

  // Check if column is resizable
  // width: "flex" = not resizable (flexible width)
  // width: undefined or "150px" etc = resizable
  const isColumnResizable = (column: Column): boolean => {
    return column.width !== "flex";
  };

  // Get column style for grid-template-columns
  const getColumnStyle = (column: Column): string => {
    // Priority 1: User manually resized this column
    const resizedWidth = resizedWidths.value.get(column.key);
    if (resizedWidth !== undefined) {
      return `${resizedWidth}px`;
    }

    // Priority 2: Column has width: "flex" - flexible, not resizable
    if (column.width === "flex") {
      return `minmax(${DEFAULT_MIN_WIDTH}px, 1fr)`;
    }

    // Priority 3: Column has explicit width - use it
    if (column.width) {
      return column.width;
    }

    // Priority 4: Default - 150px, resizable
    return `${DEFAULT_COLUMN_WIDTH}px`;
  };

  // Grid template columns
  const gridTemplateColumns = computed(() => {
    return columns.value
      .map(col => getColumnStyle(col))
      .join(" ");
  });

  // Grid template columns with checkbox column prepended
  // Any CSS length. The default is the default row's height, which VTable sets
  // on the grid: the checkbox cell is square at the default row and keeps that
  // width when `rowHeight` grows.
  const getGridTemplateWithCheckbox = (checkboxWidth = "var(--v-table-row-h-base)") => {
    return `${checkboxWidth} ${gridTemplateColumns.value}`;
  };

  // Start resize
  const startResize = (columnKey: string, event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();

    // Find the column
    const column = columns.value.find(col => col.key === columnKey);
    if (!column || !isColumnResizable(column)) {
      return; // Don't resize flex columns
    }

    // Get current width
    let currentWidth: number;

    const existingResizedWidth = resizedWidths.value.get(columnKey);
    if (existingResizedWidth !== undefined) {
      // Column was already resized - use stored value
      currentWidth = existingResizedWidth;
    }
    else if (column.width && column.width !== "flex" && column.width.endsWith("px")) {
      // Column has explicit px width
      currentWidth = parseInt(column.width, 10);
    }
    else if (!column.width) {
      // No width specified - use default
      currentWidth = DEFAULT_COLUMN_WIDTH;
    }
    else {
      // Get actual width from DOM (fallback)
      const headerCell = (event.target as HTMLElement).closest("[role=\"columnheader\"]");
      currentWidth = headerCell
        ? (headerCell as HTMLElement).offsetWidth
        : DEFAULT_COLUMN_WIDTH;
    }

    resizeState.value = {
      isResizing: true,
      columnKey,
      startX: event.clientX,
      startWidth: currentWidth,
    };

    // Add global listeners
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", stopResize);
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
  };

  // Commit the last pending pointer position. Runs at most once per frame,
  // however many mousemove events fired in between.
  const commitPendingWidth = () => {
    resizeRafId = null;
    if (pendingColumnKey === null) return;

    // ⚡ IMPORTANT: Create a NEW Map instead of mutating the existing one
    // Otherwise Vue won't detect changes (Map mutations are not tracked)
    const newMap = new Map(resizedWidths.value);
    newMap.set(pendingColumnKey, pendingWidth);
    resizedWidths.value = newMap;
  };

  // Resize process (mousemove) — throttled to one commit per animation frame,
  // so a fast drag does not rebuild the width Map on every pointer event.
  const handleMouseMove = (event: MouseEvent) => {
    if (!resizeState.value.isResizing || !resizeState.value.columnKey) {
      return;
    }

    const deltaX = event.clientX - resizeState.value.startX;

    pendingColumnKey = resizeState.value.columnKey;
    pendingWidth = Math.max(
      MIN_COLUMN_WIDTH,
      resizeState.value.startWidth + deltaX,
    );

    if (resizeRafId === null) {
      resizeRafId = requestAnimationFrame(commitPendingWidth);
    }
  };

  // End resize (mouseup)
  const stopResize = () => {
    // Flush the last pending position before tearing the state down, otherwise
    // the final few pixels of the drag are lost.
    if (resizeRafId !== null) {
      cancelAnimationFrame(resizeRafId);
      commitPendingWidth();
    }
    pendingColumnKey = null;

    resizeState.value = {
      isResizing: false,
      columnKey: null,
      startX: 0,
      startWidth: 0,
    };

    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", stopResize);
    document.body.style.cursor = "";
    document.body.style.userSelect = "";
  };

  // Double-click to reset column to its original width
  const autoFitColumn = (columnKey: string) => {
    // Remove from resized widths - column returns to original definition
    // ⚡ IMPORTANT: Create a NEW Map instead of mutation
    const newMap = new Map(resizedWidths.value);
    newMap.delete(columnKey);
    resizedWidths.value = newMap;
  };

  // Reset all widths - remove all manual resizes
  const resetWidths = () => {
    // ⚡ IMPORTANT: Create a NEW empty Map instead of mutation
    resizedWidths.value = new Map();
  };

  // Get current column width (for API/external use)
  const getColumnWidth = (columnKey: string): number | string => {
    const resizedWidth = resizedWidths.value.get(columnKey);
    if (resizedWidth !== undefined) {
      return resizedWidth;
    }

    const column = columns.value.find(col => col.key === columnKey);
    if (!column) return DEFAULT_COLUMN_WIDTH;

    // Flex column - return minmax
    if (column.width === "flex") {
      return `minmax(${DEFAULT_MIN_WIDTH}px, 1fr)`;
    }

    // Explicit width
    if (column.width) {
      return column.width;
    }

    // Default
    return DEFAULT_COLUMN_WIDTH;
  };

  return {
    gridTemplateColumns,
    getGridTemplateWithCheckbox,
    resizedWidths,
    isResizing: computed(() => resizeState.value.isResizing),
    isColumnResizable,
    startResize,
    autoFitColumn,
    getColumnWidth,
    resetWidths,
  };
}
