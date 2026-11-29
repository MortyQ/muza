// Type-only: pulls in the `GlobalComponents` augmentation without making
// index.ts part of its own components' type-resolution graph.
import type {} from "./global-components";

import "./styles/tokens.css";

export { default as VAvatar } from "./components/base/VAvatar.vue";
export { default as VButton } from "./components/base/VButton.vue";
export { default as VButtonGroup } from "./components/base/VButtonGroup.vue";
export { BUTTON_GROUP_KEY } from "./components/base/injectionKeys";
export { default as VCount } from "./components/base/VCount.vue";
export { default as VDate } from "./components/base/VDate.vue";
export {
  default as VChip, type ChipVariant, type ChipColor, type ChipSize,
} from "./components/base/VChip.vue";
export { default as VIcon } from "./components/base/VIcon.vue";
export { default as VStat } from "./components/base/VStat.vue";
export { default as VTag, type TagVariant, type TagColor, type TagSize } from "./components/base/VTag.vue";
export { default as VThemeSwitcher, type ThemeOption } from "./components/base/VThemeSwitcher.vue";
export { default as VComposer, type VComposerStatus } from "./components/inputs/VComposer.vue";
export { default as VInput } from "./components/inputs/VInput.vue";
export { default as DragNDrop } from "./components/inputs/DragNDrop.vue";
export { default as VFileUpload } from "./components/inputs/VFileUpload.vue";
export { default as VListEditor } from "./components/inputs/VListEditor.vue";
export {
  listEditorToTextList,
  textListToListEditorItems,
  type ListEditorItem,
} from "./components/inputs/VListEditor.utils";
export { default as VDatepicker } from "./components/inputs/VDatepicker.vue";
export { default as VCheckbox, type CheckboxValue, type CheckboxModelValue } from "./components/inputs/VCheckbox.vue";
export { default as VSwitch } from "./components/inputs/VSwitch.vue";
export { default as VSelect } from "./components/inputs/VSelect.vue";
export { default as VSegmentedControl, type SegmentOption } from "./components/inputs/VSegmentedControl.vue";
export { default as VTooltip } from "./components/overlay/VTooltip.vue";
export { default as VDrawer } from "./components/overlay/VDrawer.vue";
export { default as VModal } from "./components/overlay/VModal.vue";
export {
  default as NavigationGuardModal, type NavigationGuardModalProps,
} from "./components/overlay/NavigationGuardModal.vue";
export { default as VTab, type ITab, type TabSelectedPayload } from "./components/layout/VTab.vue";
export { default as VSideDock } from "./components/layout/VSideDock.vue";
export type {
  SideDockIndicator, SideDockWidth, VSideDockProps,
} from "./components/layout/VSideDock.types";
export { default as VPageLoader, type PageLoaderPlacement } from "./components/feedback/VPageLoader.vue";
export { default as VStepper } from "./components/feedback/VStepper.vue";
export type {
  StepperEmits, StepperNavScope, StepperProps, StepperSize, StepperSlots, StepperStatus,
  StepperStep,
} from "./components/feedback/VStepper.types";
export { default as VFilterPopover } from "./components/inputs/VFilterPopover.vue";
export type {
  FilterKey, FilterOption, FilterPopoverGroup, FilterSlotProps, FilterValue,
} from "./components/inputs/VFilterPopover.types";
export { default as VBulkInput } from "./components/inputs/VBulkInput.vue";
export { default as VBulkInputEditor } from "./components/inputs/VBulkInputEditor.vue";
export {
  DEFAULT_BULK_SEPARATORS, describeSeparators, hasBulkSeparator, parseBulkList, splitBulkList,
  type BulkListSummary,
} from "./components/inputs/VBulkInput.utils";
export { default as VCopyButton } from "./components/base/VCopyButton.vue";
export { default as VActionMenu } from "./components/overlay/VActionMenu.vue";
export type {
  ActionMenuItem, ActionMenuPlacement, ActionMenuVariant,
} from "./components/overlay/VActionMenu.types";
export { default as VLightbox } from "./components/overlay/VLightbox.vue";
export { default as VBulkActionBar } from "./components/overlay/VBulkActionBar.vue";
export {
  default as VUnsavedChangesModal, type UnsavedChangesModalProps,
} from "./components/overlay/VUnsavedChangesModal.vue";
export { default as VFileCard } from "./components/media/VFileCard.vue";
export { default as VFileTypeIcon } from "./components/media/VFileTypeIcon.vue";
export type {
  FileCardAction, FileCardActionVariant, FileCardKind, FileTypeTone,
} from "./components/media/types";
export { isFieldRequired } from "./utils/required";
export {
  default as VAccordion, type AccordionItem, type AccordionVariant,
} from "./components/layout/VAccordion.vue";
export {
  default as VInfoNotice, type NoticeTone, type NoticeFeature,
} from "./components/layout/VInfoNotice.vue";
export { default as VScrollPanel } from "./components/layout/VScrollPanel.vue";
export { default as VCollapse } from "./components/layout/VCollapse.vue";
export {
  default as VCard, type CardSize, type CardVariant, type CardRadius, type CardPadding,
} from "./components/layout/VCard.vue";
export { default as VAnimatedBackground } from "./components/layout/VAnimatedBackground.vue";
export { default as VFloating } from "./components/overlay/VFloating.vue";
export { default as VToaster } from "./components/feedback/VToaster.vue";
export { default as VLoader } from "./components/feedback/VLoader.vue";
export { default as VProgressBar } from "./components/feedback/VProgressBar.vue";
export { default as VMeter } from "./components/feedback/VMeter.vue";
export {
  default as VSkeleton, type SkeletonShape, type SkeletonSize,
} from "./components/feedback/VSkeleton.vue";
export { default as VEmptyState } from "./components/feedback/VEmptyState.vue";
export { default as VTable } from "./components/table/VTable.vue";

// ── Table: standalone subcomponents ─────────────────────────────────────────
export {
  DeltaValue, type DeltaValueProps,
  DeltaIndicator, type DeltaIndicatorProps,
  TableColumnPicker,
  TableEmptyState,
  TableExpandAdditionalHeadersButton,
  TableFullscreenToggle,
  TableLoadingOverlay,
  TablePagination as VTablePagination,
  TablePeriodSelect, type PeriodChangePayload,
  TablePinButton,
  TableTitleBlock,
} from "./components/table/components/index";

// ── Table: composables ──────────────────────────────────────────────────────
export {
  useTablePeriodSelect,
  type PeriodGranularity,
  type PeriodOption,
  type PeriodDateRange,
  type PeriodRequestParams,
  type UseTablePeriodSelectOptions,
} from "./components/table/composables/useTablePeriodSelect";
export {
  useTableFormatters,
  formatCellValue,
  type FormattedCellValue,
} from "./components/table/composables/useTableFormatters";
export { useLinkedTables } from "./components/table/composables/useLinkedTables";
export { useTablePage, TABLE_PAGE_KEY } from "./components/table/composables/useTablePage";
export { COLUMN_PICKER_TYPES } from "./components/table/constants";
export { TABLE_FULLSCREEN_MODAL_ID } from "./components/table/composables/useTableFullScreen";

// ── Table: page layout ──────────────────────────────────────────────────────
export {
  tableHeight,
  TABLE_PAGINATION_HEIGHT,
  TABLE_TOOLBAR_HEIGHT,
  type TableHeightOptions,
} from "./components/table/utils/tableHeight";

// ── Table: storage ──────────────────────────────────────────────────────────
export {
  default as tableStorage,
  type StorageType,
  type StorageAdapter,
} from "./components/table/utils/storage";

// ── Table: types ────────────────────────────────────────────────────────────
export type {
  Column,
  ColumnFormatOptions,
  CellContext,
  HeaderContext,
  HeaderCell,
  ExpandableRow,
  FlattenedRow,
  SortOrder,
  SortType,
  SortItem,
  SortConfig,
  RequestPayload,
  FrontSortPayload,
  PaginationConfig,
  PaginationMode,
  PaginatedResponse,
  MultiSelectConfig,
  SelectionMode,
  CheckboxState,
  CurrencyFormatter,
  DateFormatter,
  NumberFormatter,
  ToolbarConfig,
  ExportFormat,
  ColumnPickerItem,
  ColumnPickerGroup,
  ColumnPickerType,
  ColumnPickerTypeColor,
  ScrollSyncController,
  LinkedTableBindings,
  LinkedTablesOptions,
  UseLinkedTablesReturn,
  HighlightConfig,
  HighlightCoordinate,
  HighlightSyncController,
  TableHighlightState,
} from "./components/table/types/index";
export type {
  TableProps,
  TableEmits,
  RowClassNameFunction,
} from "./components/table/types/props";

export { useToast } from "./composables/useToast";
export { useModal } from "./composables/useModal";
export { useModalRegisterer, type Modal } from "./composables/useModalRegister";
export {
  useNavigationGuard,
  type UseNavigationGuardOptions,
  type UseNavigationGuardReturn,
} from "./composables/useNavigationGuard";

export type { FieldValidation } from "./types/validation";
export type { SelectOption } from "./types/select";
export {
  isSameModelValue,
  type VModelValue,
  type SelectValue,
  type SingleSelectValue,
  type MultipleSelectValue,
  type ValueComparator,
  type VModelSelectProps,
} from "./types/vmodel";

// ── Navigation Sidebar ──────────────────────────────────────────────────────
export {
  NavigationSidebar,
  createSidebar,
  useSidebarState,
  useNavigation,
  buildMenuTree,
  VWorkspaceContext,
} from "./components/navigation-sidebar";
export type {
  SidebarNavItem,
  SidebarOptions,
  SidebarInstance,
  SidebarRouteMeta,
  FlatMenuItem,
  WorkspaceContextItem,
  WorkspaceContextUser,
  WorkspaceContextPlacement,
  WorkspaceContextSection,
  WorkspaceContextSectionItem,
  WorkspaceContextSectionVariant,
} from "./components/navigation-sidebar";
