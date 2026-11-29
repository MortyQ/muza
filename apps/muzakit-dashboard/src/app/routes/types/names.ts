export const RouteNames = {
  HOME: "Home",
  LIST: "List",
  AUTH: "Auth",
  NOT_FOUND: "NotFound",
  FORBIDDEN: "Forbidden",
  PROFILE: "Profile",

  // Root level
  INTEGRATIONS: "Integrations",

  // Component guide
  COMPONENTS_BASE: "ComponentsBase",
  COMPONENTS_INPUTS: "ComponentsInputs",
  COMPONENTS_FEEDBACK: "ComponentsFeedback",
  COMPONENTS_LAYOUT: "ComponentsLayout",
  COMPONENTS_OVERLAY: "ComponentsOverlay",
  COMPONENTS_MEDIA: "ComponentsMedia",
  COMPONENTS_NAVIGATION: "ComponentsNavigation",
  COMPONENTS_TABLE: "ComponentsTable",
  COMPONENTS_TABLE_STRUCTURE: "ComponentsTableStructure",
  COMPONENTS_TABLE_SELECTION: "ComponentsTableSelection",
  COMPONENTS_TABLE_DATA: "ComponentsTableData",
  COMPONENTS_TABLE_LAYOUT: "ComponentsTableLayout",
} as const;

export type RouteNames = (typeof RouteNames)[keyof typeof RouteNames];
