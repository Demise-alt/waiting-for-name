import { u as useTranslation, U as useBackend, V as useQuery, j as jsxRuntimeExports, m as motion, W as History, X as Skeleton, L as Link, b as Button, Y as Bus, M as MapPin, d as Badge, A as ArrowRight } from "./index-BrD_Msj2.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-BotrGmYA.js";
import { C as Clock } from "./clock-CUCilSY9.js";
const SAMPLE_JOURNEYS = [
  {
    id: "j1",
    routeId: "42",
    scheduledAt: Date.now() - 1e3 * 60 * 60 * 3,
    status: "completed"
  },
  {
    id: "j2",
    routeId: "10",
    scheduledAt: Date.now() - 1e3 * 60 * 30,
    status: "ongoing"
  },
  {
    id: "j3",
    routeId: "7",
    scheduledAt: Date.now() + 1e3 * 60 * 60 * 5,
    status: "pending"
  }
];
const STATUS_CONFIG = {
  completed: {
    labelKey: "journeys.completed",
    className: "bg-secondary/20 text-secondary-foreground"
  },
  pending: {
    labelKey: "journeys.pending",
    className: "bg-primary/15 text-primary"
  },
  ongoing: {
    labelKey: "journeys.inProgress",
    className: "bg-accent/20 text-accent-foreground"
  }
};
function JourneyCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "route-card flex items-center justify-between gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-10 rounded-xl flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/3" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-20 rounded-full flex-shrink-0" })
  ] });
}
function JourneyCard({
  journey,
  idx
}) {
  const { t } = useTranslation();
  const status = STATUS_CONFIG[journey.status];
  const scheduledDateStr = new Date(journey.scheduledAt).toLocaleString(
    void 0,
    {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: idx * 0.07 },
      "data-ocid": `journeys.item.${idx + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/journeys/$id", params: { id: journey.id }, className: "block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "route-card flex items-center justify-between gap-3 group cursor-pointer hover:shadow-md", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-5 w-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: t("journeys.journeyLabel", { id: journey.id }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground mt-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3 flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: t("journeys.routeLabel", { id: journey.routeId }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-1.5 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: scheduledDateStr })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1.5 flex-shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: `status-badge ${status.className}`, children: t(status.labelKey) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-smooth" })
        ] })
      ] }) })
    }
  );
}
function EmptyJourneys() {
  const { t } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "text-center py-16 flex flex-col items-center gap-3",
      "data-ocid": "journeys.empty_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 w-14 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "h-7 w-7 text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: t("journeys.empty") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 max-w-xs mx-auto", children: t("journeys.emptyDesc") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            className: "gap-2 mt-1 transition-smooth",
            "data-ocid": "journeys.go_dashboard_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-4 w-4" }),
              t("dashboard.availableRoutes")
            ]
          }
        ) })
      ]
    }
  );
}
function JourneyList({
  journeys,
  loading
}) {
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "journeys.loading_state", children: [1, 2, 3].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(JourneyCardSkeleton, {}, k)) });
  }
  if (journeys.length === 0) return /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyJourneys, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: journeys.map((j, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(JourneyCard, { journey: j, idx }, j.id)) });
}
function JourneysPage() {
  const { t } = useTranslation();
  const { actor, isFetching } = useBackend();
  const { data: rawJourneys = [], isLoading } = useQuery({
    queryKey: ["myJourneys"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getMyJourneys();
      if (!result || result.length === 0) return SAMPLE_JOURNEYS;
      return result.map((j) => ({
        id: j.id.toString(),
        routeId: j.routeId.toString(),
        scheduledAt: Number(j.scheduledAt / BigInt(1e6)),
        status: j.status.__kind__
      }));
    },
    enabled: !!actor && !isFetching
  });
  const loading = isLoading && isFetching;
  const allJourneys = rawJourneys;
  const activeJourneys = allJourneys.filter(
    (j) => j.status === "pending" || j.status === "ongoing"
  );
  const completedJourneys = allJourneys.filter((j) => j.status === "completed");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-screen-lg mx-auto px-4 py-6 space-y-6",
      "data-ocid": "journeys.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -10 },
            animate: { opacity: 1, y: 0 },
            className: "flex items-center gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-10 w-10 rounded-xl bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "h-5 w-5 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-bold", children: t("journeys.title") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("journeys.subtitle") })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "all", "data-ocid": "journeys.filter_tabs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "all", "data-ocid": "journeys.tab.all", children: [
              t("common.all"),
              allJourneys.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 text-xs bg-muted rounded-full px-1.5 py-0.5", children: allJourneys.length })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "active", "data-ocid": "journeys.tab.active", children: [
              t("journeys.activeTab"),
              activeJourneys.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 text-xs bg-primary/10 text-primary rounded-full px-1.5 py-0.5", children: activeJourneys.length })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "completed", "data-ocid": "journeys.tab.completed", children: t("journeys.completed") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "all", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(JourneyList, { journeys: allJourneys, loading }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "active", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(JourneyList, { journeys: activeJourneys, loading }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "completed", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(JourneyList, { journeys: completedJourneys, loading }) })
        ] })
      ]
    }
  );
}
export {
  JourneysPage as default
};
