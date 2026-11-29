import authRoutes from "@/app/routes/paths/authRoutes";
import coreRoutes from "@/app/routes/paths/coreRoutes";
import docsRoutes from "@/app/routes/paths/docsRoutes";
import mockRoutes from "@/app/routes/paths/mockRoutes";

export default [
  ...authRoutes,
  ...coreRoutes,
  ...docsRoutes,
  ...mockRoutes,
];
