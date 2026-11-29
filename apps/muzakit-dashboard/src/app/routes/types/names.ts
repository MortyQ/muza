export const RouteNames = {
  HOME: "Home",
  LIST: "List",
  AUTH: "Auth",
  NOT_FOUND: "NotFound",
  FORBIDDEN: "Forbidden",
  PROFILE: "Profile",

  // Root level
  INTEGRATIONS: "Integrations",
} as const;

export type RouteNames = (typeof RouteNames)[keyof typeof RouteNames];
