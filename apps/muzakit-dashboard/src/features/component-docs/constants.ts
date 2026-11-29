import { ACTION_MENU_TEMPLATES } from "./pages/actions/actionMenu";
import { BUTTONS_TEMPLATES } from "./pages/actions/buttons";
import { COPY_BUTTON_TEMPLATES } from "./pages/actions/copyButton";
import { BULK_INPUT_TEMPLATES } from "./pages/form-controls/bulkInput";
import { DATE_PICKER_TEMPLATES } from "./pages/form-controls/datePicker";
import { FILE_UPLOAD_TEMPLATES } from "./pages/form-controls/fileUpload";
import { LIST_EDITOR_TEMPLATES } from "./pages/form-controls/listEditor";
import { SELECT_TEMPLATES } from "./pages/form-controls/select";
import { TEXT_INPUT_TEMPLATES } from "./pages/form-controls/textInput";
import { TOGGLES_TEMPLATES } from "./pages/form-controls/toggles";
import {
  COLLAPSE_TEMPLATES, DATE_TEMPLATES, ICON_TEMPLATES, METER_TEMPLATES, THEME_SWITCHER_TEMPLATES,
  TOAST_TEMPLATES,
} from "./pages/pending";
import type { DocsFamily, DocsSection } from "./types";

export const DOCS_FAMILIES: DocsFamily[] = [
  {
    id: "actions",
    title: "Actions",
    intro: "Controls that make something happen: buttons, copying a value and menus of actions.",
    icon: "lucide:mouse-pointer-click",
    pages: [
      {
        id: "buttons",
        title: "Buttons",
        intro: "The button and the track that joins several of them.",
        templates: BUTTONS_TEMPLATES,
      },
      {
        id: "copy-button",
        title: "Copy button",
        intro: "A small button that copies a value and confirms it.",
        templates: COPY_BUTTON_TEMPLATES,
      },
      {
        id: "action-menu",
        title: "Action menu",
        intro: "A menu of actions for a row or a card.",
        templates: ACTION_MENU_TEMPLATES,
      },
    ],
  },
  {
    id: "form-controls",
    title: "Form controls",
    intro: "Fields and controls that collect a value from the reader.",
    icon: "lucide:text-cursor-input",
    pages: [
      {
        id: "text-input",
        title: "Text input",
        intro: "A text field, and a composer that opens into one.",
        templates: TEXT_INPUT_TEMPLATES,
      },
      {
        id: "select",
        title: "Select",
        intro: "Choosing from a list, and filters that report as chips.",
        templates: SELECT_TEMPLATES,
        sections: ["vfilterpopover"],
      },
      {
        id: "date-picker",
        title: "Date picker",
        intro: "Picking a date or a range.",
        templates: DATE_PICKER_TEMPLATES,
      },
      {
        id: "toggles",
        title: "Toggles",
        intro: "On or off, ticked or not, and one of a few.",
        templates: TOGGLES_TEMPLATES,
      },
      {
        id: "bulk-input",
        title: "Bulk input",
        intro: "One identifier or a pasted list of them.",
        templates: BULK_INPUT_TEMPLATES,
      },
      {
        id: "file-upload",
        title: "File upload",
        intro: "Drop zones and file pickers with accepted types and a size limit.",
        templates: FILE_UPLOAD_TEMPLATES,
      },
      {
        id: "list-editor",
        title: "List editor",
        intro: "An editable list of rows, filled by hand or by pasting many at once.",
        templates: LIST_EDITOR_TEMPLATES,
      },
    ],
  },
  {
    id: "display",
    title: "Display",
    intro: "Labels, figures and marks that show a value.",
    icon: "lucide:shapes",
    pages: [
      {
        id: "tags-chips",
        title: "Tags & chips",
        intro: "Status and category labels, and chips that can be selected.",
        sections: ["vtag", "vchip"],
      },
      {
        id: "avatar",
        title: "Avatar",
        intro: "A person or entity as initials or a picture.",
        sections: ["vavatar"],
      },
      {
        id: "stats-counts",
        title: "Stats & counts",
        intro: "Headline figures, rolling counts and timestamps.",
        templates: DATE_TEMPLATES,
        sections: ["vstat"],
      },
      {
        id: "progress",
        title: "Progress",
        intro: "How far a task is, and where a measurement sits against a threshold.",
        templates: METER_TEMPLATES,
        sections: ["vprogressbar"],
      },
      {
        id: "icons",
        title: "Icons",
        intro: "Lucide icons by name.",
        templates: ICON_TEMPLATES,
      },
    ],
  },
  {
    id: "feedback",
    title: "Feedback",
    intro: "What the page says about its own state: waiting, empty, noticed, notified.",
    icon: "lucide:activity",
    pages: [
      {
        id: "loaders",
        title: "Loaders",
        intro: "A spinner, and a whole-page or in-box wait.",
        sections: ["vloader", "vpageloader"],
      },
      {
        id: "empty-state",
        title: "Empty state",
        intro: "The message shown where there is nothing to display yet.",
        sections: ["vemptystate"],
      },
      {
        id: "notices",
        title: "Notices",
        intro: "An inline notice in a tone, or a grid of feature highlights.",
        sections: ["vinfonotice"],
      },
      {
        id: "toasts",
        title: "Toasts",
        intro: "Short messages raised from code.",
        templates: TOAST_TEMPLATES,
      },
      {
        id: "stepper",
        title: "Stepper",
        intro: "A sequence of steps, for display or for navigating with a guard.",
        sections: ["vstepper"],
      },
    ],
  },
  {
    id: "containers",
    title: "Containers",
    intro: "Panels and regions that organise content on a page.",
    icon: "lucide:layout-panel-left",
    pages: [
      {
        id: "card",
        title: "Card",
        intro: "A container whose header is built from props.",
        sections: ["vcard"],
      },
      {
        id: "accordion",
        title: "Accordion",
        intro: "Collapsible panels, and the bare collapse behind them.",
        templates: COLLAPSE_TEMPLATES,
        sections: ["vaccordion"],
      },
      {
        id: "tabs",
        title: "Tabs",
        intro: "Tabs with counts, route mode and keyboard navigation.",
        sections: ["vtab"],
      },
      {
        id: "scroll-panel",
        title: "Scroll panel",
        intro: "A scrolling region with a maximum height.",
        sections: ["vscrollpanel"],
      },
      {
        id: "side-dock",
        title: "Side dock",
        intro: "A non-modal panel docked to the right edge.",
        sections: ["vsidedock"],
      },
    ],
  },
  {
    id: "overlays",
    title: "Overlays",
    intro: "Dialogs, panels and popovers that sit above the page.",
    icon: "lucide:layers",
    pages: [
      {
        id: "modal",
        title: "Modal",
        intro: "A modal dialog with a title and a description.",
        sections: ["vmodal"],
      },
      {
        id: "drawer",
        title: "Drawer",
        intro: "A side drawer with a pinned subheader above scrolling content.",
        sections: ["vdrawer"],
      },
      {
        id: "lightbox",
        title: "Lightbox",
        intro: "A full-size image or video preview.",
        sections: ["vlightbox"],
      },
      {
        id: "popover-tooltip",
        title: "Popover & tooltip",
        intro: "A panel anchored to its trigger, and a short label beside a control.",
        sections: ["vfloating", "vtooltip"],
      },
      {
        id: "unsaved-changes",
        title: "Unsaved changes",
        intro: "Dialogs that stop the reader from losing edits.",
        sections: ["vunsavedchangesmodal", "navigationguardmodal"],
      },
    ],
  },
  {
    id: "navigation",
    title: "Navigation",
    intro: "How the reader moves around and switches context.",
    icon: "lucide:compass",
    pages: [
      {
        id: "sidebar",
        title: "Sidebar",
        intro: "How a nav item stays lit, and the theme switch the sidebar carries.",
        templates: THEME_SWITCHER_TEMPLATES,
        sections: ["sidebar-route-matching"],
      },
      {
        id: "workspace-context",
        title: "Workspace context",
        intro: "The sidebar's workspace and account menu.",
        sections: ["vworkspacecontext"],
      },
    ],
  },
  {
    id: "data",
    title: "Data",
    intro: "Tables, selections of rows and file tiles.",
    icon: "lucide:table",
    pages: [
      {
        id: "table-structure",
        title: "Structure",
        group: "Table",
        intro: "How columns are set up, sorted and fixed, and how rows nest.",
        sections: ["column-setup", "two-level-expand", "three-level-expand"],
      },
      {
        id: "table-selection",
        title: "Selection",
        group: "Table",
        intro: "Pinning, fullscreen, column picking and selecting rows across a hierarchy.",
        sections: ["pinned-cross", "dependent-selection"],
      },
      {
        id: "table-data",
        title: "Data",
        group: "Table",
        intro: "Loading states, refetching, page size, toolbar slots and tables that move together.",
        sections: ["loading", "linked-tables"],
      },
      {
        id: "table-layout",
        title: "Layout",
        group: "Table",
        intro: "Row height, filling the viewport, the toolbar search and the empty state.",
        sections: ["row-height", "table-height", "toolbar-search", "empty-state"],
      },
      {
        id: "bulk-action-bar",
        title: "Bulk action bar",
        intro: "A floating bar of actions for a table selection.",
        sections: ["vbulkactionbar"],
      },
      {
        id: "file-card",
        title: "File card",
        intro: "File and media tiles with previews, and the icon for a file.",
        sections: ["vfilecard", "vfiletypeicon"],
      },
    ],
  },
];

export const DOCS_SECTIONS: DocsSection[] = [
  {
    id: "vavatar",
    name: "VAvatar",
    summary: "A person or entity as initials or a picture, with sizes, shapes, an online dot and a tone derived from the name.",
    demo: () => import("./demos/display/avatar/VAvatarDemo.vue"),
  },
  {
    id: "vchip",
    name: "VChip",
    summary: "A compact label that can be filled, soft or outlined, and selected singly or in groups through v-model.",
    demo: () => import("./demos/display/tags-chips/VChipDemo.vue"),
  },
  {
    id: "vtag",
    name: "VTag",
    summary: "A status or category label; any design-system token can drive its colour.",
    demo: () => import("./demos/display/tags-chips/VTagDemo.vue"),
  },
  {
    id: "vfilterpopover",
    name: "VFilterPopover",
    summary: "A popover of segmented filter groups that reports the active ones as chips.",
    demo: () => import("./demos/form-controls/select/VFilterPopoverDemo.vue"),
  },
  {
    id: "vstat",
    name: "VStat · VCount · VSkeleton",
    summary: "A headline figure with a rolling count and a skeleton that keeps its layout while loading.",
    demo: () => import("./demos/display/stats-counts/VStatDemo.vue"),
  },
  {
    id: "vemptystate",
    name: "VEmptyState",
    summary: "The message shown where there is nothing to display yet, with an optional action.",
    demo: () => import("./demos/feedback/empty-state/VEmptyStateDemo.vue"),
  },
  {
    id: "vprogressbar",
    name: "VProgressBar",
    summary: "A bare bar that moves when its value changes and turns green at 100%.",
    demo: () => import("./demos/display/progress/VProgressBarDemo.vue"),
  },
  {
    id: "vloader",
    name: "VLoader",
    summary: "A spinner in the five tones.",
    demo: () => import("./demos/feedback/loaders/VLoaderDemo.vue"),
  },
  {
    id: "vpageloader",
    name: "VPageLoader",
    summary: "A whole-page or in-box wait that holds back 150ms and hands its animation over.",
    demo: () => import("./demos/feedback/loaders/VPageLoaderDemo.vue"),
  },
  {
    id: "vstepper",
    name: "VStepper",
    summary: "A sequence of steps, shown for display or used to navigate with a guard before moving on.",
    demo: () => import("./demos/feedback/stepper/VStepperDemo.vue"),
  },
  {
    id: "vcard",
    name: "VCard",
    summary: "A container whose header is built from props, and which can be made clickable.",
    demo: () => import("./demos/containers/card/VCardDemo.vue"),
  },
  {
    id: "vaccordion",
    name: "VAccordion",
    summary: "Collapsible panels, single-open by default, with slots for title, actions and content.",
    demo: () => import("./demos/containers/accordion/VAccordionDemo.vue"),
  },
  {
    id: "vinfonotice",
    name: "VInfoNotice",
    summary: "An inline notice in a tone, or a grid of short feature highlights.",
    demo: () => import("./demos/feedback/notices/VInfoNoticeDemo.vue"),
  },
  {
    id: "vscrollpanel",
    name: "VScrollPanel",
    summary: "A scrolling region with a maximum height that sits in a card or on the page.",
    demo: () => import("./demos/containers/scroll-panel/VScrollPanelDemo.vue"),
  },
  {
    id: "vtab",
    name: "VTab",
    summary: "Tabs with counts, route mode and keyboard navigation.",
    demo: () => import("./demos/containers/tabs/VTabDemo.vue"),
  },
  {
    id: "vsidedock",
    name: "VSideDock",
    summary: "A non-modal panel docked to the right edge, collapsed to a strip.",
    demo: () => import("./demos/containers/side-dock/VSideDockDemo.vue"),
  },
  {
    id: "vfloating",
    name: "VFloating",
    summary: "A popover anchored to its trigger that opens on click or on hover.",
    demo: () => import("./demos/overlays/popover-tooltip/VFloatingDemo.vue"),
  },
  {
    id: "vtooltip",
    name: "VTooltip",
    summary: "A short label that appears beside a control.",
    demo: () => import("./demos/overlays/popover-tooltip/VTooltipDemo.vue"),
  },
  {
    id: "vmodal",
    name: "VModal",
    summary: "A modal dialog with a title and a description.",
    demo: () => import("./demos/overlays/modal/VModalDemo.vue"),
  },
  {
    id: "vdrawer",
    name: "VDrawer",
    summary: "A side drawer with a pinned subheader above scrolling content.",
    demo: () => import("./demos/overlays/drawer/VDrawerDemo.vue"),
  },
  {
    id: "vlightbox",
    name: "VLightbox",
    summary: "A full-size image or video preview.",
    demo: () => import("./demos/overlays/lightbox/VLightboxDemo.vue"),
  },
  {
    id: "vbulkactionbar",
    name: "VBulkActionBar",
    summary: "A floating bar of actions for a table selection.",
    demo: () => import("./demos/data/bulk-action-bar/VBulkActionBarDemo.vue"),
  },
  {
    id: "vunsavedchangesmodal",
    name: "VUnsavedChangesModal",
    summary: "The controlled discard-changes dialog.",
    demo: () => import("./demos/overlays/unsaved-changes/VUnsavedChangesModalDemo.vue"),
  },
  {
    id: "navigationguardmodal",
    name: "NavigationGuardModal",
    summary: "A prompt that blocks a route change while there are unsaved changes.",
    demo: () => import("./demos/overlays/unsaved-changes/NavigationGuardModalDemo.vue"),
  },
  {
    id: "vfiletypeicon",
    name: "VFileTypeIcon",
    summary: "The icon for a file, chosen from its name.",
    demo: () => import("./demos/data/file-card/VFileTypeIconDemo.vue"),
  },
  {
    id: "vfilecard",
    name: "VFileCard",
    summary: "File and media tiles with previews, overlay actions, selection and a menu.",
    demo: () => import("./demos/data/file-card/VFileCardDemo.vue"),
  },
  {
    id: "vworkspacecontext",
    name: "VWorkspaceContext",
    summary: "The sidebar's workspace and account menu, with switch and link sections.",
    demo: () => import("./demos/navigation/workspace-context/VWorkspaceContextDemo.vue"),
  },
  {
    id: "sidebar-route-matching",
    name: "Sidebar route matching",
    summary: "How a nav item stays lit on routes it does not point at.",
    demo: () => import("./demos/navigation/sidebar/SidebarRouteMatchingDemo.vue"),
  },
  {
    id: "column-setup",
    name: "Column setup · Sort · Fixed columns",
    summary: "A toolbar with column show/hide and reorder, multi-column sort, and left- and right-fixed columns.",
    demo: () => import("./demos/data/table/TableColumnSetupDemo.vue"),
  },
  {
    id: "two-level-expand",
    name: "2-level expand",
    summary: "Click a department row to expand its employees; each child row is a regular data row.",
    demo: () => import("./demos/data/table/TableTwoLevelExpandDemo.vue"),
  },
  {
    id: "three-level-expand",
    name: "3-level expand",
    summary: "Three levels of nesting: expand a company to see divisions, then each division to see teams.",
    demo: () => import("./demos/data/table/TableThreeLevelExpandDemo.vue"),
  },
  {
    id: "pinned-cross",
    name: "Pinned cross · Fullscreen · Column picker",
    summary: "Pin a row and a column to draw a cross, expand to fullscreen and pick columns from groups.",
    demo: () => import("./demos/data/table/TablePinnedCrossDemo.vue"),
  },
  {
    id: "loading",
    name: "Loading · Refetch · Page size · Toolbar slots",
    summary: "Refetch over a dimmed overlay, a first-load skeleton, a page-size changer and toolbar slots.",
    demo: () => import("./demos/data/table/TableLoadingDemo.vue"),
  },
  {
    id: "linked-tables",
    name: "Linked tables",
    summary: "Two tables in one group: scrolling or pinning in one is mirrored in the other.",
    demo: () => import("./demos/data/table/TableLinkedDemo.vue"),
  },
  {
    id: "dependent-selection",
    name: "Dependent selection",
    summary: "Select-all over collapsed parents also selects every row beneath them.",
    demo: () => import("./demos/data/table/TableDependentSelectDemo.vue"),
  },
  {
    id: "empty-state",
    name: "Custom empty state",
    summary: "The empty-state slot replaces the default icon, title and description.",
    demo: () => import("./demos/data/table/TableEmptyStateDemo.vue"),
  },
  {
    id: "toolbar-search",
    name: "Toolbar search beside filters",
    summary: "The search column stops at 280px so the filters slot sits right next to it.",
    demo: () => import("./demos/data/table/TableToolbarSearchDemo.vue"),
  },
  {
    id: "row-height",
    name: "Row height",
    summary: "Taller body rows while the header and the checkbox column keep the default size.",
    demo: () => import("./demos/data/table/TableRowHeightDemo.vue"),
  },
  {
    id: "table-height",
    name: "Sized by tableHeight",
    summary: "A table, its toolbar and its pagination bar filling the viewport below the page chrome.",
    demo: () => import("./demos/data/table/TableHeightDemo.vue"),
  },
];
