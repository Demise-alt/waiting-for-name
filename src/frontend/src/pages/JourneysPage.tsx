import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useBackend } from "@/hooks/useBackend";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Bus, Clock, History, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

type JourneyStatus = "pending" | "ongoing" | "completed";

interface BackendJourney {
  id: bigint;
  routeId: bigint;
  scheduledAt: bigint;
  completedAt: { __kind__: "Some"; value: bigint } | { __kind__: "None" };
  status: { __kind__: "pending" | "ongoing" | "completed" };
}

interface DisplayJourney {
  id: string;
  routeId: string;
  scheduledAt: number;
  status: JourneyStatus;
}

// Fallback sample data shown when backend returns empty
const SAMPLE_JOURNEYS: DisplayJourney[] = [
  {
    id: "j1",
    routeId: "42",
    scheduledAt: Date.now() - 1000 * 60 * 60 * 3,
    status: "completed",
  },
  {
    id: "j2",
    routeId: "10",
    scheduledAt: Date.now() - 1000 * 60 * 30,
    status: "ongoing",
  },
  {
    id: "j3",
    routeId: "7",
    scheduledAt: Date.now() + 1000 * 60 * 60 * 5,
    status: "pending",
  },
];

const STATUS_CONFIG: Record<
  JourneyStatus,
  { labelKey: string; className: string }
> = {
  completed: {
    labelKey: "journeys.completed",
    className: "bg-secondary/20 text-secondary-foreground",
  },
  pending: {
    labelKey: "journeys.pending",
    className: "bg-primary/15 text-primary",
  },
  ongoing: {
    labelKey: "journeys.inProgress",
    className: "bg-accent/20 text-accent-foreground",
  },
};

function JourneyCardSkeleton() {
  return (
    <div className="route-card flex items-center justify-between gap-3">
      <div className="flex items-start gap-3 flex-1 min-w-0">
        <Skeleton className="h-10 w-10 rounded-xl flex-shrink-0" />
        <div className="space-y-2 flex-1 min-w-0">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
          <Skeleton className="h-3 w-1/3" />
        </div>
      </div>
      <Skeleton className="h-6 w-20 rounded-full flex-shrink-0" />
    </div>
  );
}

function JourneyCard({
  journey,
  idx,
}: { journey: DisplayJourney; idx: number }) {
  const { t } = useTranslation();
  const status = STATUS_CONFIG[journey.status];
  const scheduledDateStr = new Date(journey.scheduledAt).toLocaleString(
    undefined,
    {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    },
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.07 }}
      data-ocid={`journeys.item.${idx + 1}`}
    >
      <Link to="/journeys/$id" params={{ id: journey.id }} className="block">
        <div className="route-card flex items-center justify-between gap-3 group cursor-pointer hover:shadow-md">
          <div className="flex items-start gap-3 min-w-0">
            <div className="flex-shrink-0 h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center mt-0.5">
              <Bus className="h-5 w-5 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">
                {t("journeys.journeyLabel", { id: journey.id })}
              </p>
              <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                <MapPin className="h-3 w-3 flex-shrink-0" />
                <span className="truncate">
                  {t("journeys.routeLabel", { id: journey.routeId })}
                </span>
              </div>
              <div className="flex items-center gap-1 mt-1.5 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>{scheduledDateStr}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
            <Badge className={`status-badge ${status.className}`}>
              {t(status.labelKey)}
            </Badge>
            <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-smooth" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function EmptyJourneys() {
  const { t } = useTranslation();
  return (
    <div
      className="text-center py-16 flex flex-col items-center gap-3"
      data-ocid="journeys.empty_state"
    >
      <div className="h-14 w-14 rounded-full bg-muted flex items-center justify-center">
        <History className="h-7 w-7 text-muted-foreground" />
      </div>
      <div>
        <p className="font-semibold text-foreground">{t("journeys.empty")}</p>
        <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto">
          {t("journeys.emptyDesc")}
        </p>
      </div>
      <Link to="/">
        <Button
          variant="outline"
          className="gap-2 mt-1 transition-smooth"
          data-ocid="journeys.go_dashboard_button"
        >
          <Bus className="h-4 w-4" />
          {t("dashboard.availableRoutes")}
        </Button>
      </Link>
    </div>
  );
}

function JourneyList({
  journeys,
  loading,
}: { journeys: DisplayJourney[]; loading: boolean }) {
  if (loading) {
    return (
      <div className="space-y-3" data-ocid="journeys.loading_state">
        {[1, 2, 3].map((k) => (
          <JourneyCardSkeleton key={k} />
        ))}
      </div>
    );
  }
  if (journeys.length === 0) return <EmptyJourneys />;
  return (
    <div className="space-y-3">
      {journeys.map((j, idx) => (
        <JourneyCard key={j.id} journey={j} idx={idx} />
      ))}
    </div>
  );
}

export default function JourneysPage() {
  const { t } = useTranslation();
  const { actor, isFetching } = useBackend();

  const { data: rawJourneys = [], isLoading } = useQuery<DisplayJourney[]>({
    queryKey: ["myJourneys"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await (
        actor as unknown as { getMyJourneys: () => Promise<BackendJourney[]> }
      ).getMyJourneys();
      if (!result || result.length === 0) return SAMPLE_JOURNEYS;
      return result.map((j) => ({
        id: j.id.toString(),
        routeId: j.routeId.toString(),
        scheduledAt: Number(j.scheduledAt / BigInt(1_000_000)),
        status: j.status.__kind__ as JourneyStatus,
      }));
    },
    enabled: !!actor && !isFetching,
  });

  const loading = isLoading && isFetching;
  const allJourneys = rawJourneys;
  const activeJourneys = allJourneys.filter(
    (j) => j.status === "pending" || j.status === "ongoing",
  );
  const completedJourneys = allJourneys.filter((j) => j.status === "completed");

  return (
    <div
      className="max-w-screen-lg mx-auto px-4 py-6 space-y-6"
      data-ocid="journeys.page"
    >
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-primary/10">
          <History className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-display font-bold">
            {t("journeys.title")}
          </h1>
          <p className="text-xs text-muted-foreground">
            {t("journeys.subtitle")}
          </p>
        </div>
      </motion.div>

      <Tabs defaultValue="all" data-ocid="journeys.filter_tabs">
        <TabsList>
          <TabsTrigger value="all" data-ocid="journeys.tab.all">
            {t("common.all")}
            {allJourneys.length > 0 && (
              <span className="ml-1.5 text-xs bg-muted rounded-full px-1.5 py-0.5">
                {allJourneys.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="active" data-ocid="journeys.tab.active">
            {t("journeys.activeTab")}
            {activeJourneys.length > 0 && (
              <span className="ml-1.5 text-xs bg-primary/10 text-primary rounded-full px-1.5 py-0.5">
                {activeJourneys.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="completed" data-ocid="journeys.tab.completed">
            {t("journeys.completed")}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4">
          <JourneyList journeys={allJourneys} loading={loading} />
        </TabsContent>

        <TabsContent value="active" className="mt-4">
          <JourneyList journeys={activeJourneys} loading={loading} />
        </TabsContent>

        <TabsContent value="completed" className="mt-4">
          <JourneyList journeys={completedJourneys} loading={loading} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
