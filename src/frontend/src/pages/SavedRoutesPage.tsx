import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Bookmark,
  CalendarDays,
  MapPin,
  Navigation,
  Trash2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { type PlannedRoute, useSavedRoutes } from "../hooks/useSavedRoutes";

function RouteCard({
  route,
  index,
  onDelete,
  onLoad,
}: {
  route: PlannedRoute;
  index: number;
  onDelete: (id: string) => void;
  onLoad: (route: PlannedRoute) => void;
}) {
  const { t } = useTranslation();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const formattedDate = new Date(route.createdAt).toLocaleDateString(
    undefined,
    { month: "short", day: "numeric", year: "numeric" },
  );

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ delay: index * 0.06 }}
        data-ocid={`saved_routes.item.${index + 1}`}
      >
        <Card className="card-elevated hover:shadow-lg transition-smooth h-full group">
          <CardHeader className="pb-2">
            <div className="flex items-start justify-between gap-2">
              <CardTitle className="text-sm font-semibold leading-tight truncate">
                {route.name}
              </CardTitle>
              {route.waypoints.length > 0 && (
                <Badge
                  variant="secondary"
                  className="text-[10px] flex-shrink-0"
                >
                  {route.waypoints.length} {t("savedRoutes.waypointsShort")}
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* Route stops */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3 text-secondary flex-shrink-0" />
                <span className="truncate">{route.startLocation}</span>
              </div>
              {route.waypoints.slice(0, 2).map((wp) => (
                <div
                  key={wp.id}
                  className="flex items-center gap-2 text-xs text-muted-foreground pl-1"
                >
                  <Navigation className="h-3 w-3 text-accent flex-shrink-0" />
                  <span className="truncate">
                    {wp.name || t("routePlanner.unnamedWaypoint")}
                  </span>
                </div>
              ))}
              {route.waypoints.length > 2 && (
                <p className="text-[10px] text-muted-foreground pl-5">
                  +{route.waypoints.length - 2} {t("savedRoutes.moreStops")}
                </p>
              )}
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3 text-primary flex-shrink-0" />
                <span className="truncate">{route.destination}</span>
              </div>
            </div>

            {/* Date */}
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <CalendarDays className="h-3.5 w-3.5" />
              <span>
                {t("savedRoutes.savedOn")} {formattedDate}
              </span>
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-1">
              <Button
                size="sm"
                className="flex-1 gap-1.5 transition-smooth"
                onClick={() => onLoad(route)}
                data-ocid={`saved_routes.load_button.${index + 1}`}
              >
                {t("savedRoutes.loadInPlanner")}
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10 flex-shrink-0 transition-smooth"
                onClick={() => setConfirmDelete(true)}
                aria-label={t("common.delete")}
                data-ocid={`saved_routes.delete_button.${index + 1}`}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Delete confirmation */}
      <AlertDialog open={confirmDelete} onOpenChange={setConfirmDelete}>
        <AlertDialogContent
          data-ocid={`saved_routes.delete_dialog.${index + 1}`}
        >
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("savedRoutes.deleteConfirmTitle")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("savedRoutes.deleteConfirmDesc", { name: route.name })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              data-ocid={`saved_routes.delete_cancel.${index + 1}`}
            >
              {t("common.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
              onClick={() => onDelete(route.id)}
              data-ocid={`saved_routes.delete_confirm.${index + 1}`}
            >
              {t("common.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

export default function SavedRoutesPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { routes, deleteRoute } = useSavedRoutes();

  // Use sessionStorage to pass quick-load data to planner
  const handleLoad = (route: PlannedRoute) => {
    sessionStorage.setItem("transitflow_load_route", JSON.stringify(route));
    toast.success(t("savedRoutes.loadedInPlanner"));
    navigate({ to: "/route-planner" });
  };

  const handleDelete = (id: string) => {
    deleteRoute(id);
    toast.success(t("savedRoutes.deleted"));
  };

  return (
    <div
      className="max-w-screen-lg mx-auto px-4 py-6 space-y-6"
      data-ocid="saved_routes.page"
    >
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-secondary/15">
            <Bookmark className="h-5 w-5 text-secondary" />
          </div>
          <div>
            <h1 className="text-xl font-display font-bold">
              {t("savedRoutes.title")}
            </h1>
            <p className="text-xs text-muted-foreground">
              {routes.length} {t("savedRoutes.routeCount")}
            </p>
          </div>
        </div>
        <Link to="/route-planner">
          <Button
            className="gap-2 transition-smooth"
            data-ocid="saved_routes.plan_route_button"
          >
            <Navigation className="h-4 w-4" />
            {t("savedRoutes.planNewRoute")}
          </Button>
        </Link>
      </motion.div>

      {routes.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20 space-y-4"
          data-ocid="saved_routes.empty_state"
        >
          <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-muted/50 mx-auto">
            <Bookmark className="h-8 w-8 text-muted-foreground" />
          </div>
          <p className="font-semibold text-foreground">
            {t("savedRoutes.empty")}
          </p>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto">
            {t("savedRoutes.emptyDesc")}
          </p>
          <Link to="/route-planner">
            <Button
              variant="outline"
              className="mt-2 gap-2"
              data-ocid="saved_routes.empty_plan_button"
            >
              <Navigation className="h-4 w-4" />
              {t("savedRoutes.planNewRoute")}
            </Button>
          </Link>
        </motion.div>
      ) : (
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          data-ocid="saved_routes.list"
        >
          <AnimatePresence>
            {routes.map((route, idx) => (
              <RouteCard
                key={route.id}
                route={route}
                index={idx}
                onDelete={handleDelete}
                onLoad={handleLoad}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
