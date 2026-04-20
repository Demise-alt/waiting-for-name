import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { ThemeProvider } from "next-themes";
import { Suspense, lazy } from "react";
import { Layout } from "./components/Layout";
import DashboardPage from "./pages/DashboardPage";
import { useUserStore } from "./stores/useUserStore";
import "./i18n";

const NotificationsPage = lazy(() => import("./pages/NotificationsPage"));
const RoutePlannerPage = lazy(() => import("./pages/RoutePlannerPage"));
const SavedRoutesPage = lazy(() => import("./pages/SavedRoutesPage"));
const JourneysPage = lazy(() => import("./pages/JourneysPage"));
const JourneyDetailPage = lazy(() => import("./pages/JourneyDetailPage"));
const RouteDetailPage = lazy(() => import("./pages/RouteDetailPage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));

// Root route with Layout
const rootRoute = createRootRoute({
  component: () => {
    const { preferences } = useUserStore();
    return (
      <ThemeProvider
        attribute="class"
        defaultTheme={preferences.theme}
        enableSystem
        storageKey="transitflow_theme"
      >
        <Layout />
      </ThemeProvider>
    );
  },
});

// Page routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: DashboardPage,
});

const notificationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notifications",
  component: () => (
    <Suspense fallback={<PageSkeleton />}>
      <NotificationsPage />
    </Suspense>
  ),
});

const routePlannerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/route-planner",
  component: () => (
    <Suspense fallback={<PageSkeleton />}>
      <RoutePlannerPage />
    </Suspense>
  ),
});

const savedRoutesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/saved-routes",
  component: () => (
    <Suspense fallback={<PageSkeleton />}>
      <SavedRoutesPage />
    </Suspense>
  ),
});

const journeysRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/journeys",
  component: () => (
    <Suspense fallback={<PageSkeleton />}>
      <JourneysPage />
    </Suspense>
  ),
});

const journeyDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/journeys/$id",
  component: () => (
    <Suspense fallback={<PageSkeleton />}>
      <JourneyDetailPage />
    </Suspense>
  ),
});

const routeDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/routes/$id",
  component: () => (
    <Suspense fallback={<PageSkeleton />}>
      <RouteDetailPage />
    </Suspense>
  ),
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: () => (
    <Suspense fallback={<PageSkeleton />}>
      <ProfilePage />
    </Suspense>
  ),
});

function PageSkeleton() {
  return (
    <div
      className="max-w-screen-xl mx-auto px-4 py-6 space-y-4"
      data-ocid="page.loading_state"
    >
      {["s1", "s2", "s3"].map((key) => (
        <div key={key} className="h-24 rounded-lg bg-muted animate-pulse" />
      ))}
    </div>
  );
}

const routeTree = rootRoute.addChildren([
  indexRoute,
  notificationsRoute,
  routePlannerRoute,
  savedRoutesRoute,
  journeysRoute,
  journeyDetailRoute,
  routeDetailRoute,
  profileRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
