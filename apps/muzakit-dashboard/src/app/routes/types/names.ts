export const RouteNames = {
  HOME: "Home",
  LIST: "List",
  AUTH: "Auth",
  NOT_FOUND: "NotFound",
  FORBIDDEN: "Forbidden",
  ANALYTICS: "Analytics",

  // Reports group (level 2)
  REPORTS_OVERVIEW: "ReportsOverview",
  REPORTS_MONTHLY: "ReportsMonthly",
  REPORTS_CUSTOM: "ReportsCustom",

  // Reports/Quarterly sub-group (level 3)
  REPORTS_QUARTERLY_Q1: "ReportsQuarterlyQ1",
  REPORTS_QUARTERLY_Q2: "ReportsQuarterlyQ2",

  // Settings group (level 2)
  SETTINGS_PROFILE: "SettingsProfile",
  SETTINGS_TEAM: "SettingsTeam",
  SETTINGS_BILLING: "SettingsBilling",

  // Settings/Account sub-group (level 3)
  SETTINGS_ACCOUNT_SECURITY: "SettingsAccountSecurity",
  SETTINGS_ACCOUNT_NOTIFICATIONS: "SettingsAccountNotifications",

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
} as const;

export type RouteNames = (typeof RouteNames)[keyof typeof RouteNames];
