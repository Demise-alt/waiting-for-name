import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useBackend } from "@/hooks/useBackend";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Bell,
  Bus,
  CalendarCheck,
  MapPin,
  Navigation,
  Star,
  User,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { useNotificationStore } from "../stores/useNotificationStore";

interface BusRoute {
  id: bigint;
  name: string;
  description: string;
  origin: string;
  destination: string;
  averageRating: number;
  totalRatings: bigint;
}

const QUICK_ACTIONS = [
  {
    key: "planRoute",
    icon: Navigation,
    to: "/route-planner" as const,
    color: "text-primary",
    bg: "bg-primary/10",
    ocid: "dashboard.quick_action.plan_route",
  },
  {
    key: "myJourneys",
    icon: Bus,
    to: "/journeys" as const,
    color: "text-secondary",
    bg: "bg-secondary/10",
    ocid: "dashboard.quick_action.journeys",
  },
  {
    key: "notifications",
    icon: Bell,
    to: "/notifications" as const,
    color: "text-accent",
    bg: "bg-accent/10",
    ocid: "dashboard.quick_action.notifications",
  },
  {
    key: "profile",
    icon: User,
    to: "/profile" as const,
    color: "text-chart-4",
    bg: "bg-chart-4/10",
    ocid: "dashboard.quick_action.profile",
  },
] as const;

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`h-3 w-3 ${s <= Math.round(rating) ? "fill-accent text-accent" : "text-muted-foreground"}`}
        />
      ))}
      <span className="text-xs text-muted-foreground ml-1">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

function RouteCardSkeleton() {
  return (
    <div className="route-card space-y-2">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-3 w-1/2" />
      <Skeleton className="h-3 w-1/3" />
    </div>
  );
}

function BusRouteCard({ route, idx }: { route: BusRoute; idx: number }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  const { addNotification } = useNotificationStore();
  const [booked, setBooked] = useState(false);

  const bookMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      // createJourney(routeId, scheduledAt)
      const scheduledAt = BigInt(Date.now()) * BigInt(1_000_000);
      await (
        actor as unknown as {
          createJourney: (
            routeId: bigint,
            scheduledAt: bigint,
          ) => Promise<unknown>;
        }
      ).createJourney(route.id, scheduledAt);
    },
    onSuccess: () => {
      setBooked(true);
      toast.success(t("dashboard.bookingSuccess", { name: route.name }));
      addNotification({
        type: "booking_confirmed",
        title: t("notifications.types.booking_confirmed"),
        message: t("dashboard.bookingConfirmedMsg", { name: route.name }),
        channel: "in_app",
        metadata: { route: route.name },
      });
      queryClient.invalidateQueries({ queryKey: ["myJourneys"] });
    },
    onError: () => {
      toast.error(t("common.error"));
    },
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.06 }}
      data-ocid={`dashboard.route_card.${idx + 1}`}
    >
      <div className="route-card group flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex-shrink-0 h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
              <Bus className="h-4 w-4 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">
                {route.name}
              </p>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3 flex-shrink-0" />
                <span className="truncate">
                  {route.origin} → {route.destination}
                </span>
              </div>
            </div>
          </div>
          <StarRating rating={route.averageRating} />
        </div>

        {route.description && (
          <p className="text-xs text-muted-foreground line-clamp-2">
            {route.description}
          </p>
        )}

        <div className="flex items-center gap-2 pt-1">
          <Button
            size="sm"
            variant="outline"
            className="flex-1 gap-1.5 text-xs transition-smooth"
            onClick={() =>
              navigate({
                to: "/routes/$id",
                params: { id: route.id.toString() },
              })
            }
            data-ocid={`dashboard.view_route_button.${idx + 1}`}
          >
            {t("journeys.viewDetails")}
            <ArrowRight className="h-3 w-3" />
          </Button>
          <Button
            size="sm"
            className="flex-1 gap-1.5 text-xs transition-smooth"
            onClick={() => bookMutation.mutate()}
            disabled={bookMutation.isPending || booked}
            data-ocid={`dashboard.book_journey_button.${idx + 1}`}
          >
            {bookMutation.isPending ? (
              <span className="flex items-center gap-1">
                <span className="h-3 w-3 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
                {t("common.loading")}
              </span>
            ) : booked ? (
              <span className="flex items-center gap-1">
                <CalendarCheck className="h-3 w-3" />
                {t("dashboard.booked")}
              </span>
            ) : (
              <span className="flex items-center gap-1">
                <CalendarCheck className="h-3 w-3" />
                {t("dashboard.bookJourney")}
              </span>
            )}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

export default function DashboardPage() {
  const { t } = useTranslation();
  const { actor, isFetching } = useBackend();

  const { data: busRoutes = [], isLoading: routesLoading } = useQuery<
    BusRoute[]
  >({
    queryKey: ["busRoutes"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as unknown as { listBusRoutes: () => Promise<BusRoute[]> }
      ).listBusRoutes();
    },
    enabled: !!actor && !isFetching,
  });

  return (
    <div
      className="max-w-screen-xl mx-auto px-4 py-6 space-y-8"
      data-ocid="dashboard.page"
    >
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-between flex-wrap gap-3"
      >
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            {t("dashboard.welcome")} 👋
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {new Date().toLocaleDateString(undefined, {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <Link to="/route-planner">
          <Button
            className="gap-2 transition-smooth"
            data-ocid="dashboard.plan_trip_button"
          >
            <Zap className="h-4 w-4" />
            {t("dashboard.planFirstTrip")}
          </Button>
        </Link>
      </motion.div>

      {/* Quick Action Cards */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        data-ocid="dashboard.quick_actions"
      >
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
          {t("dashboard.quickActions")}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {QUICK_ACTIONS.map(
            ({ key, icon: Icon, to, color, bg, ocid }, idx) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.07 + 0.15 }}
              >
                <Link to={to} data-ocid={ocid}>
                  <Card className="card-elevated hover:shadow-lg transition-smooth cursor-pointer group">
                    <CardContent className="p-4 flex flex-col items-center text-center gap-2">
                      <div
                        className={`flex items-center justify-center h-11 w-11 rounded-xl ${bg} group-hover:scale-105 transition-smooth`}
                      >
                        <Icon className={`h-5 w-5 ${color}`} />
                      </div>
                      <p className="text-sm font-medium text-foreground">
                        {t(`dashboard.actions.${key}`)}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ),
          )}
        </div>
      </motion.section>

      {/* Bus Routes Section */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        data-ocid="dashboard.bus_routes_section"
      >
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
            {t("dashboard.availableRoutes")}
          </h2>
          <Link to="/route-planner">
            <Button
              variant="ghost"
              size="sm"
              className="gap-1 text-primary text-xs transition-smooth"
              data-ocid="dashboard.view_all_routes"
            >
              {t("common.all")} <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        {routesLoading ? (
          <div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
            data-ocid="dashboard.routes.loading_state"
          >
            {[1, 2, 3].map((k) => (
              <RouteCardSkeleton key={k} />
            ))}
          </div>
        ) : busRoutes.length === 0 ? (
          <Card
            className="card-subtle"
            data-ocid="dashboard.routes.empty_state"
          >
            <CardContent className="py-12 flex flex-col items-center text-center gap-3">
              <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                <Bus className="h-6 w-6 text-muted-foreground" />
              </div>
              <div>
                <p className="font-semibold text-foreground">
                  {t("dashboard.noRoutes")}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {t("dashboard.noRoutesDesc")}
                </p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {busRoutes.map((route, idx) => (
              <BusRouteCard key={route.id.toString()} route={route} idx={idx} />
            ))}
          </div>
        )}
      </motion.section>
    </div>
  );
}
