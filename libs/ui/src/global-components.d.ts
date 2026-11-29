// Global component types live outside index.ts on purpose: declaring them
// alongside the component exports makes index.ts part of its own components'
// type-resolution graph, and the resulting cycle degrades inferred types to
// `any` (TS7022) in components that use globally registered children.

export {};

declare module "vue" {
  export interface GlobalComponents {
    NavigationSidebar: typeof import("./components/navigation-sidebar/NavigationSidebar.vue").default
    VWorkspaceContext: typeof import("./components/navigation-sidebar/components/workspace-context/VWorkspaceContext.vue").default
    VAvatar: typeof import("./components/base/VAvatar.vue").default
    VButton: typeof import("./components/base/VButton.vue").default
    VButtonGroup: typeof import("./components/base/VButtonGroup.vue").default
    VCount: typeof import("./components/base/VCount.vue").default
    VDate: typeof import("./components/base/VDate.vue").default
    VIcon: typeof import("./components/base/VIcon.vue").default
    VStat: typeof import("./components/base/VStat.vue").default
    VTag: typeof import("./components/base/VTag.vue").default
    VThemeSwitcher: typeof import("./components/base/VThemeSwitcher.vue").default
    VComposer: typeof import("./components/inputs/VComposer.vue").default
    VInput: typeof import("./components/inputs/VInput.vue").default
    VDatepicker: typeof import("./components/inputs/VDatepicker.vue").default
    VCheckbox: typeof import("./components/inputs/VCheckbox.vue").default
    VSwitch: typeof import("./components/inputs/VSwitch.vue").default
    VSelect: typeof import("./components/inputs/VSelect.vue").default
    VSegmentedControl: typeof import("./components/inputs/VSegmentedControl.vue").default
    VTooltip: typeof import("./components/overlay/VTooltip.vue").default
    VDrawer: typeof import("./components/overlay/VDrawer.vue").default
    VModal: typeof import("./components/overlay/VModal.vue").default
    VTab: typeof import("./components/layout/VTab.vue").default
    VCard: typeof import("./components/layout/VCard.vue").default
    VAnimatedBackground: typeof import("./components/layout/VAnimatedBackground.vue").default
    VFloating: typeof import("./components/overlay/VFloating.vue").default
    VToaster: typeof import("./components/feedback/VToaster.vue").default
    VLoader: typeof import("./components/feedback/VLoader.vue").default
    VProgressBar: typeof import("./components/feedback/VProgressBar.vue").default
    VMeter: typeof import("./components/feedback/VMeter.vue").default
    VSkeleton: typeof import("./components/feedback/VSkeleton.vue").default
    VEmptyState: typeof import("./components/feedback/VEmptyState.vue").default
    VCollapse: typeof import("./components/layout/VCollapse.vue").default
    VTablePagination: typeof import("./components/table/components/TablePagination.vue").default
    TableTitleBlock: typeof import("./components/table/components/TableTitleBlock.vue").default
    TableEmptyState: typeof import("./components/table/components/TableEmptyState.vue").default
    TablePeriodSelect: typeof import("./components/table/components/TablePeriodSelect.vue").default
    DeltaValue: typeof import("./components/table/components/DeltaValue.vue").default
    DeltaIndicator: typeof import("./components/table/components/DeltaIndicator.vue").default
    VAccordion: typeof import("./components/layout/VAccordion.vue").default
    VInfoNotice: typeof import("./components/layout/VInfoNotice.vue").default
    VScrollPanel: typeof import("./components/layout/VScrollPanel.vue").default
    VChip: typeof import("./components/base/VChip.vue").default
    DragNDrop: typeof import("./components/inputs/DragNDrop.vue").default
    VFileUpload: typeof import("./components/inputs/VFileUpload.vue").default
    VListEditor: typeof import("./components/inputs/VListEditor.vue").default
    NavigationGuardModal: typeof import("./components/overlay/NavigationGuardModal.vue").default
    VTable: typeof import("./components/table/VTable.vue").default
    VSideDock: typeof import("./components/layout/VSideDock.vue").default
    VPageLoader: typeof import("./components/feedback/VPageLoader.vue").default
    VStepper: typeof import("./components/feedback/VStepper.vue").default
    VFilterPopover: typeof import("./components/inputs/VFilterPopover.vue").default
    VBulkInput: typeof import("./components/inputs/VBulkInput.vue").default
    VBulkInputEditor: typeof import("./components/inputs/VBulkInputEditor.vue").default
    VCopyButton: typeof import("./components/base/VCopyButton.vue").default
    VActionMenu: typeof import("./components/overlay/VActionMenu.vue").default
    VLightbox: typeof import("./components/overlay/VLightbox.vue").default
    VBulkActionBar: typeof import("./components/overlay/VBulkActionBar.vue").default
    VUnsavedChangesModal: typeof import("./components/overlay/VUnsavedChangesModal.vue").default
    VFileCard: typeof import("./components/media/VFileCard.vue").default
    VFileTypeIcon: typeof import("./components/media/VFileTypeIcon.vue").default
  }
}
