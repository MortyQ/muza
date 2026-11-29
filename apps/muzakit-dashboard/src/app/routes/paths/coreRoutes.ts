import { RouteNames } from "@/app/routes/types/names";
import type { ExtendedFilterKey } from "@/shared/config/global-filter/filterRegistry";

export default [
  {
    path: "/home",
    name: RouteNames.HOME,
    component: () => import("@/pages/HomePage.vue"),
    meta: {
      title: "Dashboard",
      showInMenu: true,
      menuTitle: "Home",
      menuIcon: "lucide:home",
      menuOrder: 1,
      permissions: ["read:list"],
      filters: {
        show: ["dateRange", "granularity"] as ExtendedFilterKey[],
      },
    },
  },
  {
    path: "/profile",
    name: RouteNames.PROFILE,
    component: () => import("@/pages/ProfilePage.vue"),
    meta: {
      title: "Profile",
      showInMenu: false,
      permissions: ["read:list"],
    },
  },
];
