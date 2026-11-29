import authRoutes from "@/app/routes/paths/authRoutes";
import coreRoutes from "@/app/routes/paths/coreRoutes";
import docsRoutes from "@/app/routes/paths/docsRoutes";

export default [
  ...authRoutes,
  ...coreRoutes,
  ...docsRoutes,
];
