import { c as createLucideIcon, j as jsxRuntimeExports, i as cn, u as useTranslation, r as reactExports, m as motion, C as Card, h as CardContent, M as MapPin, b as Button, N as Navigation, k as ue } from "./index-BrD_Msj2.js";
import { R as Root, C as Content, a as Close, T as Title, P as Portal, O as Overlay, u as useSavedRoutes } from "./useSavedRoutes-Cc3hwGM1.js";
import { X, L as Label } from "./label-DyzQ9dxA.js";
import { S as Separator } from "./separator-CdaOf_xy.js";
import { A as AnimatePresence } from "./index-DXd4hhu0.js";
import { C as CircleCheck } from "./circle-check-tCwrj5hz.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
  ["path", { d: "M17 20V4", key: "1ejh1v" }],
  ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
  ["path", { d: "M7 4v16", key: "1glfcx" }]
];
const ArrowUpDown = createLucideIcon("arrow-up-down", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", key: "1fy3hk" }],
  ["line", { x1: "12", x2: "12", y1: "7", y2: "13", key: "1cppfj" }],
  ["line", { x1: "15", x2: "9", y1: "10", y2: "10", key: "1gty7f" }]
];
const BookmarkPlus = createLucideIcon("bookmark-plus", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode);
function Dialog({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { "data-slot": "dialog", ...props });
}
function DialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { "data-slot": "dialog-portal", ...props });
}
function DialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay,
    {
      "data-slot": "dialog-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogPortal, { "data-slot": "dialog-portal", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Content,
      {
        "data-slot": "dialog-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        ),
        ...props,
        children: [
          children,
          showCloseButton && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Close,
            {
              "data-slot": "dialog-close",
              className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
}
function DialogHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
}
function DialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title,
    {
      "data-slot": "dialog-title",
      className: cn("text-lg leading-none font-semibold", className),
      ...props
    }
  );
}
function Input({ className, type, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      type,
      "data-slot": "input",
      className: cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      ),
      ...props
    }
  );
}
const MAX_WAYPOINTS = 5;
function RoutePreviewCard({
  startLocation,
  destination,
  waypoints
}) {
  const { t } = useTranslation();
  const stops = [
    startLocation,
    ...waypoints.map((w) => w.name),
    destination
  ].filter(Boolean);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border border-primary/20 bg-primary/5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-primary flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: t("routePlanner.routePreview") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full", children: [
        waypoints.length,
        " ",
        t("routePlanner.waypointCount")
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5 pl-1", children: stops.map((stop, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-0.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `h-2.5 w-2.5 rounded-full flex-shrink-0 ${idx === 0 ? "bg-secondary" : idx === stops.length - 1 ? "bg-primary" : "bg-accent"}`
          }
        ),
        idx < stops.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-4 bg-border" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-foreground truncate", children: stop })
    ] }, stop)) })
  ] }) });
}
function RoutePlannerPage() {
  const { t } = useTranslation();
  const { saveRoute } = useSavedRoutes();
  const [startLocation, setStartLocation] = reactExports.useState("Downtown Station");
  const [destination, setDestination] = reactExports.useState("University Campus");
  const [waypoints, setWaypoints] = reactExports.useState([]);
  const [showSaveDialog, setShowSaveDialog] = reactExports.useState(false);
  const [routeName, setRouteName] = reactExports.useState("");
  const canAddWaypoint = waypoints.length < MAX_WAYPOINTS;
  const addWaypoint = () => {
    if (!canAddWaypoint) return;
    setWaypoints((prev) => [
      ...prev,
      { id: `wp_${Date.now()}`, name: "", lat: 0, lng: 0 }
    ]);
  };
  const removeWaypoint = (id) => {
    setWaypoints((prev) => prev.filter((w) => w.id !== id));
  };
  const updateWaypointName = (id, name) => {
    setWaypoints((prev) => prev.map((w) => w.id === id ? { ...w, name } : w));
  };
  const handleSwap = () => {
    setStartLocation(destination);
    setDestination(startLocation);
  };
  const openSaveDialog = () => {
    if (!startLocation.trim() || !destination.trim()) {
      ue.error(t("routePlanner.saveValidationError"));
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
      waypoints
    });
    setShowSaveDialog(false);
    ue.success(t("routePlanner.routeSaved"));
  };
  const hasPreview = startLocation.trim() && destination.trim();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-screen-xl mx-auto px-4 py-6",
      "data-ocid": "route_planner.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.h1,
          {
            className: "text-xl font-display font-bold mb-5",
            initial: { opacity: 0, y: -8 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.3 },
            children: t("routePlanner.title")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-5 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "lg:col-span-2 space-y-4",
              initial: { opacity: 0, x: -12 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.4 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 p-2 rounded-lg bg-secondary/10", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-secondary animate-pulse" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-secondary font-medium", children: t("routePlanner.realTimeTraffic") })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground uppercase tracking-wide", children: t("routePlanner.from") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        value: startLocation,
                        onChange: (e) => setStartLocation(e.target.value),
                        className: "pl-9",
                        placeholder: t("routePlanner.fromPlaceholder"),
                        "data-ocid": "route_planner.from_input"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "icon",
                    className: "h-8 w-8 rounded-full transition-smooth",
                    onClick: handleSwap,
                    "aria-label": t("routePlanner.swapLocations"),
                    "data-ocid": "route_planner.swap_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpDown, { className: "h-4 w-4" })
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: waypoints.map((wp, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, height: 0 },
                    animate: { opacity: 1, height: "auto" },
                    exit: { opacity: 0, height: 0 },
                    transition: { duration: 0.2 },
                    className: "space-y-1.5 overflow-hidden",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground uppercase tracking-wide", children: t("routePlanner.waypoint", { number: idx + 1 }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-accent" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Input,
                            {
                              value: wp.name,
                              onChange: (e) => updateWaypointName(wp.id, e.target.value),
                              className: "pl-9",
                              placeholder: t("routePlanner.waypointPlaceholder"),
                              "data-ocid": `route_planner.waypoint_input.${idx + 1}`
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            variant: "ghost",
                            size: "icon",
                            className: "h-9 w-9 flex-shrink-0 text-destructive hover:text-destructive hover:bg-destructive/10 transition-smooth",
                            onClick: () => removeWaypoint(wp.id),
                            "aria-label": t("routePlanner.removeWaypoint"),
                            "data-ocid": `route_planner.remove_waypoint.${idx + 1}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "h-4 w-4" })
                          }
                        )
                      ] })
                    ]
                  },
                  wp.id
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground uppercase tracking-wide", children: t("routePlanner.to") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        value: destination,
                        onChange: (e) => setDestination(e.target.value),
                        className: "pl-9",
                        placeholder: t("routePlanner.toPlaceholder"),
                        "data-ocid": "route_planner.to_input"
                      }
                    )
                  ] })
                ] }),
                canAddWaypoint && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    className: "w-full gap-2 text-muted-foreground border border-dashed border-border transition-smooth hover:border-primary/40 hover:text-primary",
                    onClick: addWaypoint,
                    "data-ocid": "route_planner.add_waypoint_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                      t("routePlanner.addWaypoint"),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-[10px] opacity-60", children: [
                        waypoints.length,
                        "/",
                        MAX_WAYPOINTS
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    className: "w-full gap-2 transition-smooth",
                    variant: "default",
                    onClick: openSaveDialog,
                    "data-ocid": "route_planner.save_route_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(BookmarkPlus, { className: "h-4 w-4" }),
                      t("routePlanner.saveRoute")
                    ]
                  }
                )
              ] }) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "lg:col-span-3 space-y-4",
              initial: { opacity: 0, x: 12 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.4, delay: 0.15 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "h-52 bg-gradient-to-br from-primary/15 via-secondary/10 to-muted flex items-center justify-center relative",
                    "data-ocid": "route_planner.map_view",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "absolute inset-0 opacity-25",
                          style: {
                            backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 40px,oklch(var(--border)) 40px,oklch(var(--border)) 41px),repeating-linear-gradient(90deg,transparent,transparent 40px,oklch(var(--border)) 40px,oklch(var(--border)) 41px)"
                          }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center z-10 px-4", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-8 w-8 text-primary mx-auto mb-2" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground truncate max-w-xs mx-auto", children: [
                          startLocation || t("routePlanner.from"),
                          " →",
                          " ",
                          destination || t("routePlanner.to")
                        ] }),
                        waypoints.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: t("routePlanner.viaWaypoints", {
                          count: waypoints.length
                        }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-secondary mt-1 font-medium", children: t("routePlanner.realTimeTraffic") })
                      ] })
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: hasPreview && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 10 },
                    animate: { opacity: 1, y: 0 },
                    exit: { opacity: 0, y: -6 },
                    transition: { duration: 0.3 },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      RoutePreviewCard,
                      {
                        startLocation,
                        destination,
                        waypoints
                      }
                    )
                  },
                  "preview"
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated bg-muted/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: t("routePlanner.tipsTitle") }),
                  [
                    t("routePlanner.tip1"),
                    t("routePlanner.tip2"),
                    t("routePlanner.tip3")
                  ].map((tip) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: tip })
                  ] }, tip))
                ] }) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showSaveDialog, onOpenChange: setShowSaveDialog, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "sm:max-w-md",
            "data-ocid": "route_planner.save_dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: t("routePlanner.saveRouteTitle") }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "route-name", children: t("routePlanner.routeNameLabel") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "route-name",
                      value: routeName,
                      onChange: (e) => setRouteName(e.target.value),
                      placeholder: t("routePlanner.routeNamePlaceholder"),
                      onKeyDown: (e) => e.key === "Enter" && handleSaveConfirm(),
                      "data-ocid": "route_planner.route_name_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/50 p-3 space-y-1.5 text-xs", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5 text-secondary" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
                      t("routePlanner.from"),
                      ":"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: startLocation })
                  ] }),
                  waypoints.map((wp, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center gap-2 text-muted-foreground pl-4",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1 w-1 rounded-full bg-accent" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
                          t("routePlanner.waypoint", { number: i + 1 }),
                          ":"
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: wp.name || t("routePlanner.unnamedWaypoint") })
                      ]
                    },
                    wp.id
                  )),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5 text-primary" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
                      t("routePlanner.to"),
                      ":"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: destination })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "outline",
                      onClick: () => setShowSaveDialog(false),
                      "data-ocid": "route_planner.save_cancel_button",
                      children: t("common.cancel")
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      onClick: handleSaveConfirm,
                      disabled: !routeName.trim(),
                      "data-ocid": "route_planner.save_confirm_button",
                      children: t("common.save")
                    }
                  )
                ] })
              ] })
            ]
          }
        ) })
      ]
    }
  );
}
export {
  RoutePlannerPage as default
};
