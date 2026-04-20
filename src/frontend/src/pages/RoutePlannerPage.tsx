import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  ArrowUpDown,
  BookmarkPlus,
  CheckCircle2,
  MapPin,
  Minus,
  Navigation,
  Plus,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { type PlannedWaypoint, useSavedRoutes } from "../hooks/useSavedRoutes";

const MAX_WAYPOINTS = 5;

function RoutePreviewCard({
  startLocation,
  destination,
  waypoints,
}: {
  startLocation: string;
  destination: string;
  waypoints: PlannedWaypoint[];
}) {
  const { t } = useTranslation();
  const stops = [
    startLocation,
    ...waypoints.map((w) => w.name),
    destination,
  ].filter(Boolean);

  return (
    <Card className="border border-primary/20 bg-primary/5">
      <CardContent className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
          <span className="text-sm font-semibold text-foreground">
            {t("routePlanner.routePreview")}
          </span>
          <span className="ml-auto text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
            {waypoints.length} {t("routePlanner.waypointCount")}
          </span>
        </div>
        <div className="space-y-1.5 pl-1">
          {stops.map((stop, idx) => (
            <div key={stop} className="flex items-center gap-2.5">
              <div className="flex flex-col items-center gap-0.5">
                <div
                  className={`h-2.5 w-2.5 rounded-full flex-shrink-0 ${idx === 0 ? "bg-secondary" : idx === stops.length - 1 ? "bg-primary" : "bg-accent"}`}
                />
                {idx < stops.length - 1 && (
                  <div className="w-px h-4 bg-border" />
                )}
              </div>
              <span className="text-xs text-foreground truncate">{stop}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function RoutePlannerPage() {
  const { t } = useTranslation();
  const { saveRoute } = useSavedRoutes();

  const [startLocation, setStartLocation] = useState("Downtown Station");
  const [destination, setDestination] = useState("University Campus");
  const [waypoints, setWaypoints] = useState<PlannedWaypoint[]>([]);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [routeName, setRouteName] = useState("");

  const canAddWaypoint = waypoints.length < MAX_WAYPOINTS;

  const addWaypoint = () => {
    if (!canAddWaypoint) return;
    setWaypoints((prev) => [
      ...prev,
      { id: `wp_${Date.now()}`, name: "", lat: 0.0, lng: 0.0 },
    ]);
  };

  const removeWaypoint = (id: string) => {
    setWaypoints((prev) => prev.filter((w) => w.id !== id));
  };

  const updateWaypointName = (id: string, name: string) => {
    setWaypoints((prev) => prev.map((w) => (w.id === id ? { ...w, name } : w)));
  };

  const handleSwap = () => {
    setStartLocation(destination);
    setDestination(startLocation);
  };

  const openSaveDialog = () => {
    if (!startLocation.trim() || !destination.trim()) {
      toast.error(t("routePlanner.saveValidationError"));
      return;
    }
    setRouteName(routeName || `${startLocation} → ${destination}`);
    setShowSaveDialog(true);
  };

  const handleSaveConfirm = () => {
    if (!routeName.trim()) return;
    saveRoute({
      name: routeName.trim(),
      startLocation: startLocation.trim(),
      destination: destination.trim(),
      waypoints,
    });
    setShowSaveDialog(false);
    toast.success(t("routePlanner.routeSaved"));
  };

  const hasPreview = startLocation.trim() && destination.trim();

  return (
    <div
      className="max-w-screen-xl mx-auto px-4 py-6"
      data-ocid="route_planner.page"
    >
      <motion.h1
        className="text-xl font-display font-bold mb-5"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {t("routePlanner.title")}
      </motion.h1>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Form Panel */}
        <motion.div
          className="lg:col-span-2 space-y-4"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="card-elevated">
            <CardContent className="p-4 space-y-4">
              {/* Traffic indicator */}
              <div className="flex items-center gap-2 p-2 rounded-lg bg-secondary/10">
                <span className="h-2 w-2 rounded-full bg-secondary animate-pulse" />
                <span className="text-xs text-secondary font-medium">
                  {t("routePlanner.realTimeTraffic")}
                </span>
              </div>

              {/* Start location */}
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                  {t("routePlanner.from")}
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary" />
                  <Input
                    value={startLocation}
                    onChange={(e) => setStartLocation(e.target.value)}
                    className="pl-9"
                    placeholder={t("routePlanner.fromPlaceholder")}
                    data-ocid="route_planner.from_input"
                  />
                </div>
              </div>

              {/* Swap */}
              <div className="flex items-center justify-center">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-full transition-smooth"
                  onClick={handleSwap}
                  aria-label={t("routePlanner.swapLocations")}
                  data-ocid="route_planner.swap_button"
                >
                  <ArrowUpDown className="h-4 w-4" />
                </Button>
              </div>

              {/* Waypoints */}
              <AnimatePresence initial={false}>
                {waypoints.map((wp, idx) => (
                  <motion.div
                    key={wp.id}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-1.5 overflow-hidden"
                  >
                    <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                      {t("routePlanner.waypoint", { number: idx + 1 })}
                    </Label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Navigation className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-accent" />
                        <Input
                          value={wp.name}
                          onChange={(e) =>
                            updateWaypointName(wp.id, e.target.value)
                          }
                          className="pl-9"
                          placeholder={t("routePlanner.waypointPlaceholder")}
                          data-ocid={`route_planner.waypoint_input.${idx + 1}`}
                        />
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 flex-shrink-0 text-destructive hover:text-destructive hover:bg-destructive/10 transition-smooth"
                        onClick={() => removeWaypoint(wp.id)}
                        aria-label={t("routePlanner.removeWaypoint")}
                        data-ocid={`route_planner.remove_waypoint.${idx + 1}`}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Destination */}
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                  {t("routePlanner.to")}
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
                  <Input
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="pl-9"
                    placeholder={t("routePlanner.toPlaceholder")}
                    data-ocid="route_planner.to_input"
                  />
                </div>
              </div>

              {/* Add Waypoint */}
              {canAddWaypoint && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full gap-2 text-muted-foreground border border-dashed border-border transition-smooth hover:border-primary/40 hover:text-primary"
                  onClick={addWaypoint}
                  data-ocid="route_planner.add_waypoint_button"
                >
                  <Plus className="h-4 w-4" />
                  {t("routePlanner.addWaypoint")}
                  <span className="ml-auto text-[10px] opacity-60">
                    {waypoints.length}/{MAX_WAYPOINTS}
                  </span>
                </Button>
              )}

              <Separator />

              {/* Save Route */}
              <Button
                className="w-full gap-2 transition-smooth"
                variant="default"
                onClick={openSaveDialog}
                data-ocid="route_planner.save_route_button"
              >
                <BookmarkPlus className="h-4 w-4" />
                {t("routePlanner.saveRoute")}
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Preview Panel */}
        <motion.div
          className="lg:col-span-3 space-y-4"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          {/* Map placeholder */}
          <Card className="card-elevated overflow-hidden">
            <div
              className="h-52 bg-gradient-to-br from-primary/15 via-secondary/10 to-muted flex items-center justify-center relative"
              data-ocid="route_planner.map_view"
            >
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg,transparent,transparent 40px,oklch(var(--border)) 40px,oklch(var(--border)) 41px),repeating-linear-gradient(90deg,transparent,transparent 40px,oklch(var(--border)) 40px,oklch(var(--border)) 41px)",
                }}
              />
              <div className="text-center z-10 px-4">
                <MapPin className="h-8 w-8 text-primary mx-auto mb-2" />
                <p className="text-sm font-semibold text-foreground truncate max-w-xs mx-auto">
                  {startLocation || t("routePlanner.from")} →{" "}
                  {destination || t("routePlanner.to")}
                </p>
                {waypoints.length > 0 && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {t("routePlanner.viaWaypoints", {
                      count: waypoints.length,
                    })}
                  </p>
                )}
                <p className="text-xs text-secondary mt-1 font-medium">
                  {t("routePlanner.realTimeTraffic")}
                </p>
              </div>
            </div>
          </Card>

          {/* Route preview card */}
          <AnimatePresence>
            {hasPreview && (
              <motion.div
                key="preview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
              >
                <RoutePreviewCard
                  startLocation={startLocation}
                  destination={destination}
                  waypoints={waypoints}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tips */}
          <Card className="card-elevated bg-muted/40">
            <CardContent className="p-4 space-y-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                {t("routePlanner.tipsTitle")}
              </p>
              {[
                t("routePlanner.tip1"),
                t("routePlanner.tip2"),
                t("routePlanner.tip3"),
              ].map((tip) => (
                <div key={tip} className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                  <p className="text-xs text-muted-foreground">{tip}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Save Route Dialog */}
      <Dialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
        <DialogContent
          className="sm:max-w-md"
          data-ocid="route_planner.save_dialog"
        >
          <DialogHeader>
            <DialogTitle>{t("routePlanner.saveRouteTitle")}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <Label htmlFor="route-name">
                {t("routePlanner.routeNameLabel")}
              </Label>
              <Input
                id="route-name"
                value={routeName}
                onChange={(e) => setRouteName(e.target.value)}
                placeholder={t("routePlanner.routeNamePlaceholder")}
                onKeyDown={(e) => e.key === "Enter" && handleSaveConfirm()}
                data-ocid="route_planner.route_name_input"
              />
            </div>

            {/* Summary */}
            <div className="rounded-lg bg-muted/50 p-3 space-y-1.5 text-xs">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-secondary" />
                <span className="font-medium">{t("routePlanner.from")}:</span>
                <span className="truncate">{startLocation}</span>
              </div>
              {waypoints.map((wp, i) => (
                <div
                  key={wp.id}
                  className="flex items-center gap-2 text-muted-foreground pl-4"
                >
                  <span className="h-1 w-1 rounded-full bg-accent" />
                  <span className="font-medium">
                    {t("routePlanner.waypoint", { number: i + 1 })}:
                  </span>
                  <span className="truncate">
                    {wp.name || t("routePlanner.unnamedWaypoint")}
                  </span>
                </div>
              ))}
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                <span className="font-medium">{t("routePlanner.to")}:</span>
                <span className="truncate">{destination}</span>
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => setShowSaveDialog(false)}
                data-ocid="route_planner.save_cancel_button"
              >
                {t("common.cancel")}
              </Button>
              <Button
                onClick={handleSaveConfirm}
                disabled={!routeName.trim()}
                data-ocid="route_planner.save_confirm_button"
              >
                {t("common.save")}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
