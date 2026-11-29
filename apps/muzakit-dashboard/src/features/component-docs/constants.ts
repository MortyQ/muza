import type { DocsCategoryInfo, DocsSection, DocsCategory } from "./types";

export const DOCS_CATEGORIES: DocsCategoryInfo[] = [
  { id: "base", title: "Base", intro: "Small building blocks: avatars, chips, tags and copy buttons.", icon: "lucide:shapes" },
  { id: "inputs", title: "Inputs", intro: "Fields and controls that collect a value from the reader.", icon: "lucide:text-cursor-input" },
  { id: "feedback", title: "Feedback", intro: "Figures, empty states and loaders that say what the page is doing.", icon: "lucide:activity" },
  { id: "layout", title: "Layout", intro: "Containers and panels that organise content on a page.", icon: "lucide:layout-panel-left" },
  { id: "overlay", title: "Overlay", intro: "Popovers, dialogs and floating bars that sit above the page.", icon: "lucide:layers" },
  { id: "media", title: "Media", intro: "File and media tiles with previews.", icon: "lucide:image" },
  { id: "navigation", title: "Navigation", intro: "Workspace switching and how the sidebar decides what is active.", icon: "lucide:compass" },
  { id: "table", title: "Table", intro: "VTable examples: columns, sorting, selection, expansion and loading.", icon: "lucide:table" },
];

export const DOCS_SECTIONS: Record<DocsCategory, DocsSection[]> = {
  base: [
    {
      id: "vavatar",
      name: "VAvatar",
      summary: "A person or entity as initials or a picture, with sizes, shapes, an online dot and a tone derived from the name.",
      demo: () => import("./demos/base/VAvatarDemo.vue"),
    },
    {
      id: "vchip",
      name: "VChip",
      summary: "A compact label that can be filled, soft or outlined, and selected singly or in groups through v-model.",
      demo: () => import("./demos/base/VChipDemo.vue"),
    },
    {
      id: "vtag",
      name: "VTag",
      summary: "A status or category label; any design-system token can drive its colour.",
      demo: () => import("./demos/base/VTagDemo.vue"),
    },
    {
      id: "vcopybutton",
      name: "VCopyButton",
      summary: "A button that copies a value to the clipboard and confirms it.",
      demo: () => import("./demos/base/VCopyButtonDemo.vue"),
    },
  ],
  inputs: [
    {
      id: "vinput",
      name: "VInput",
      summary: "A text field with a floating label and a required marker.",
      demo: () => import("./demos/inputs/VInputDemo.vue"),
    },
    {
      id: "vselect",
      name: "VSelect",
      summary: "A dropdown for choosing one or several options, with search and disabled entries.",
      demo: () => import("./demos/inputs/VSelectDemo.vue"),
    },
    {
      id: "vdatepicker",
      name: "VDatepicker",
      summary: "A date field whose calendar opens above any modal or drawer, unclipped.",
      demo: () => import("./demos/inputs/VDatepickerDemo.vue"),
    },
    {
      id: "vsegmentedcontrol",
      name: "VSegmentedControl",
      summary: "A row of mutually exclusive options that wraps when it runs out of room.",
      demo: () => import("./demos/inputs/VSegmentedControlDemo.vue"),
    },
    {
      id: "vfilterpopover",
      name: "VFilterPopover",
      summary: "A popover of segmented filter groups that reports the active ones as chips.",
      demo: () => import("./demos/inputs/VFilterPopoverDemo.vue"),
    },
    {
      id: "vbulkinput",
      name: "VBulkInput",
      summary: "A field that takes one identifier or a pasted list of them.",
      demo: () => import("./demos/inputs/VBulkInputDemo.vue"),
    },
    {
      id: "vfileupload",
      name: "DragNDrop · VFileUpload",
      summary: "Drop zones and file pickers with accepted types and a size limit.",
      demo: () => import("./demos/inputs/VFileUploadDemo.vue"),
    },
    {
      id: "vlisteditor",
      name: "VListEditor",
      summary: "An editable list of rows, filled by hand or by pasting many at once.",
      demo: () => import("./demos/inputs/VListEditorDemo.vue"),
    },
  ],
  feedback: [
    {
      id: "vstat",
      name: "VStat · VCount · VSkeleton",
      summary: "A headline figure with a rolling count and a skeleton that keeps its layout while loading.",
      demo: () => import("./demos/feedback/VStatDemo.vue"),
    },
    {
      id: "vemptystate",
      name: "VEmptyState",
      summary: "The message shown where there is nothing to display yet, with an optional action.",
      demo: () => import("./demos/feedback/VEmptyStateDemo.vue"),
    },
    {
      id: "vprogressbar",
      name: "VProgressBar",
      summary: "A bare bar that moves when its value changes and turns green at 100%.",
      demo: () => import("./demos/feedback/VProgressBarDemo.vue"),
    },
    {
      id: "vloader",
      name: "VLoader",
      summary: "A spinner in the five tones.",
      demo: () => import("./demos/feedback/VLoaderDemo.vue"),
    },
    {
      id: "vpageloader",
      name: "VPageLoader",
      summary: "A whole-page or in-box wait that holds back 150ms and hands its animation over.",
      demo: () => import("./demos/feedback/VPageLoaderDemo.vue"),
    },
    {
      id: "vstepper",
      name: "VStepper",
      summary: "A sequence of steps, shown for display or used to navigate with a guard before moving on.",
      demo: () => import("./demos/feedback/VStepperDemo.vue"),
    },
  ],
  layout: [
    {
      id: "vcard",
      name: "VCard",
      summary: "A container whose header is built from props, and which can be made clickable.",
      demo: () => import("./demos/layout/VCardDemo.vue"),
    },
    {
      id: "vaccordion",
      name: "VAccordion",
      summary: "Collapsible panels, single-open by default, with slots for title, actions and content.",
      demo: () => import("./demos/layout/VAccordionDemo.vue"),
    },
    {
      id: "vinfonotice",
      name: "VInfoNotice",
      summary: "An inline notice in a tone, or a grid of short feature highlights.",
      demo: () => import("./demos/layout/VInfoNoticeDemo.vue"),
    },
    {
      id: "vscrollpanel",
      name: "VScrollPanel",
      summary: "A scrolling region with a maximum height that sits in a card or on the page.",
      demo: () => import("./demos/layout/VScrollPanelDemo.vue"),
    },
    {
      id: "vtab",
      name: "VTab",
      summary: "Tabs with counts, route mode and keyboard navigation.",
      demo: () => import("./demos/layout/VTabDemo.vue"),
    },
    {
      id: "vsidedock",
      name: "VSideDock",
      summary: "A non-modal panel docked to the right edge, collapsed to a strip.",
      demo: () => import("./demos/layout/VSideDockDemo.vue"),
    },
  ],
  overlay: [
    {
      id: "vfloating",
      name: "VFloating",
      summary: "A popover anchored to its trigger that opens on click or on hover.",
      demo: () => import("./demos/overlay/VFloatingDemo.vue"),
    },
    {
      id: "vtooltip",
      name: "VTooltip",
      summary: "A short label that appears beside a control.",
      demo: () => import("./demos/overlay/VTooltipDemo.vue"),
    },
    {
      id: "vmodal",
      name: "VModal",
      summary: "A modal dialog with a title and a description.",
      demo: () => import("./demos/overlay/VModalDemo.vue"),
    },
    {
      id: "vdrawer",
      name: "VDrawer",
      summary: "A side drawer with a pinned subheader above scrolling content.",
      demo: () => import("./demos/overlay/VDrawerDemo.vue"),
    },
    {
      id: "vactionmenu",
      name: "VActionMenu",
      summary: "A keyboard-navigable menu of actions.",
      demo: () => import("./demos/overlay/VActionMenuDemo.vue"),
    },
    {
      id: "vlightbox",
      name: "VLightbox",
      summary: "A full-size image or video preview.",
      demo: () => import("./demos/overlay/VLightboxDemo.vue"),
    },
    {
      id: "vbulkactionbar",
      name: "VBulkActionBar",
      summary: "A floating bar of actions for a table selection.",
      demo: () => import("./demos/overlay/VBulkActionBarDemo.vue"),
    },
    {
      id: "vunsavedchangesmodal",
      name: "VUnsavedChangesModal",
      summary: "The controlled discard-changes dialog.",
      demo: () => import("./demos/overlay/VUnsavedChangesModalDemo.vue"),
    },
    {
      id: "navigationguardmodal",
      name: "NavigationGuardModal",
      summary: "A prompt that blocks a route change while there are unsaved changes.",
      demo: () => import("./demos/overlay/NavigationGuardModalDemo.vue"),
    },
  ],
  media: [
    {
      id: "vfiletypeicon",
      name: "VFileTypeIcon",
      summary: "The icon for a file, chosen from its name.",
      demo: () => import("./demos/media/VFileTypeIconDemo.vue"),
    },
    {
      id: "vfilecard",
      name: "VFileCard",
      summary: "File and media tiles with previews, overlay actions, selection and a menu.",
      demo: () => import("./demos/media/VFileCardDemo.vue"),
    },
  ],
  navigation: [
    {
      id: "vworkspacecontext",
      name: "VWorkspaceContext",
      summary: "The sidebar's workspace and account menu, with switch and link sections.",
      demo: () => import("./demos/navigation/VWorkspaceContextDemo.vue"),
    },
    {
      id: "sidebar-route-matching",
      name: "Sidebar route matching",
      summary: "How a nav item stays lit on routes it does not point at.",
      demo: () => import("./demos/navigation/SidebarRouteMatchingDemo.vue"),
    },
  ],
  table: [
    {
      id: "column-setup",
      name: "Column setup · Sort · Fixed columns",
      summary: "A toolbar with column show/hide and reorder, multi-column sort, and left- and right-fixed columns.",
      demo: () => import("./demos/table/TableColumnSetupDemo.vue"),
    },
    {
      id: "two-level-expand",
      name: "2-level expand",
      summary: "Click a department row to expand its employees; each child row is a regular data row.",
      demo: () => import("./demos/table/TableTwoLevelExpandDemo.vue"),
    },
    {
      id: "three-level-expand",
      name: "3-level expand",
      summary: "Three levels of nesting: expand a company to see divisions, then each division to see teams.",
      demo: () => import("./demos/table/TableThreeLevelExpandDemo.vue"),
    },
    {
      id: "pinned-cross",
      name: "Pinned cross · Fullscreen · Column picker",
      summary: "Pin a row and a column to draw a cross, expand to fullscreen and pick columns from groups.",
      demo: () => import("./demos/table/TablePinnedCrossDemo.vue"),
    },
    {
      id: "loading",
      name: "Loading · Refetch · Page size · Toolbar slots",
      summary: "Refetch over a dimmed overlay, a first-load skeleton, a page-size changer and toolbar slots.",
      demo: () => import("./demos/table/TableLoadingDemo.vue"),
    },
    {
      id: "linked-tables",
      name: "Linked tables",
      summary: "Two tables in one group: scrolling or pinning in one is mirrored in the other.",
      demo: () => import("./demos/table/TableLinkedDemo.vue"),
    },
    {
      id: "dependent-selection",
      name: "Dependent selection",
      summary: "Select-all over collapsed parents also selects every row beneath them.",
      demo: () => import("./demos/table/TableDependentSelectDemo.vue"),
    },
    {
      id: "empty-state",
      name: "Custom empty state",
      summary: "The empty-state slot replaces the default icon, title and description.",
      demo: () => import("./demos/table/TableEmptyStateDemo.vue"),
    },
    {
      id: "toolbar-search",
      name: "Toolbar search beside filters",
      summary: "The search column stops at 280px so the filters slot sits right next to it.",
      demo: () => import("./demos/table/TableToolbarSearchDemo.vue"),
    },
    {
      id: "row-height",
      name: "Row height",
      summary: "Taller body rows while the header and the checkbox column keep the default size.",
      demo: () => import("./demos/table/TableRowHeightDemo.vue"),
    },
    {
      id: "table-height",
      name: "Sized by tableHeight",
      summary: "A table, its toolbar and its pagination bar filling the viewport below the page chrome.",
      demo: () => import("./demos/table/TableHeightDemo.vue"),
    },
  ],
};
