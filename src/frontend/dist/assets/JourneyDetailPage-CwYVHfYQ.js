import { c as createLucideIcon, u as useTranslation, a1 as useParams, U as useBackend, r as reactExports, j as jsxRuntimeExports, L as Link, b as Button, m as motion, C as Card, Y as Bus, d as Badge, h as CardContent, M as MapPin, a2 as CalendarCheck, X as Skeleton, f as CardHeader, g as CardTitle, a3 as Star } from "./index-BrD_Msj2.js";
import { S as Separator } from "./separator-CdaOf_xy.js";
import { C as CircleAlert, A as ArrowLeft, T as Textarea, S as Send } from "./textarea-CK8t3P5m.js";
import { C as Clock } from "./clock-CUCilSY9.js";
import { C as CircleCheck } from "./circle-check-tCwrj5hz.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5", key: "1osxxc" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M3 10h5", key: "r794hk" }],
  ["path", { d: "M17.5 17.5 16 16.3V14", key: "akvzfd" }],
  ["circle", { cx: "16", cy: "16", r: "6", key: "qoo3c4" }]
];
const CalendarClock = createLucideIcon("calendar-clock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",
      key: "qn84l0"
    }
  ],
  ["path", { d: "M13 5v2", key: "dyzc3o" }],
  ["path", { d: "M13 17v2", key: "1ont0d" }],
  ["path", { d: "M13 11v2", key: "1wjjxi" }]
];
const Ticket = createLucideIcon("ticket", __iconNode);
const MOCK_JOURNEYS = {
  "1": {
    id: "1",
    routeId: "42",
    routeName: "Route 42 – Express",
    from: "Downtown Station",
    to: "University Campus",
    departureTime: Date.now() - 1e3 * 60 * 60 * 3,
    arrivalTime: Date.now() - 1e3 * 60 * 60 * 2,
    status: "completed",
    fare: 2.5,
    ticketNumber: "TF-2026-001",
    hasReview: false,
    completedAt: Date.now() - 1e3 * 60 * 60 * 2
  },
  "2": {
    id: "2",
    routeId: "10",
    routeName: "Route 10 – Local",
    from: "Central Park",
    to: "Airport Terminal",
    departureTime: Date.now() - 1e3 * 60 * 30,
    arrivalTime: Date.now() + 1e3 * 60 * 15,
    status: "in_progress",
    fare: 3.7,
    ticketNumber: "TF-2026-002",
    hasReview: false
  },
  "3": {
    id: "3",
    routeId: "7",
    routeName: "Route 7 – Direct",
    from: "West End Terminal",
    to: "Business District",
    departureTime: Date.now() + 1e3 * 60 * 60 * 22,
    arrivalTime: Date.now() + 1e3 * 60 * 60 * 23,
    status: "upcoming",
    fare: 2,
    ticketNumber: "TF-2026-003",
    hasReview: false
  }
};
const STATUS_STYLE = {
  completed: "bg-secondary/20 text-secondary-foreground border-secondary/30",
  upcoming: "bg-primary/15 text-primary border-primary/30",
  in_progress: "bg-accent/20 text-accent-foreground border-accent/30",
  cancelled: "bg-destructive/20 text-destructive border-destructive/30",
  pending: "bg-muted text-muted-foreground border-border",
  ongoing: "bg-accent/20 text-accent-foreground border-accent/30"
};
function StarPicker({
  value,
  onChange
}) {
  const [hovered, setHovered] = reactExports.useState(0);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex items-center gap-1",
      "data-ocid": "journey_detail.star_picker",
      children: [1, 2, 3, 4, 5].map((star) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "cursor-pointer transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded",
          onClick: () => onChange(star),
          onMouseEnter: () => setHovered(star),
          onMouseLeave: () => setHovered(0),
          "aria-label": `${star} star`,
          "data-ocid": `journey_detail.star.${star}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Star,
            {
              className: `h-6 w-6 transition-colors duration-150 ${(hovered || value) >= star ? "fill-accent text-accent" : "text-muted-foreground/40"}`
            }
          )
        },
        star
      ))
    }
  );
}
function JourneyDetailPage() {
  const { t } = useTranslation();
  const { id } = useParams({ from: "/journeys/$id" });
  const { actor } = useBackend();
  const [isCompleting, setIsCompleting] = reactExports.useState(false);
  const [completeError, setCompleteError] = reactExports.useState(null);
  const [rating, setRating] = reactExports.useState(0);
  const [reviewText, setReviewText] = reactExports.useState("");
  const [isSubmitting, setIsSubmitting] = reactExports.useState(false);
  const [submitState, setSubmitState] = reactExports.useState(
    "idle"
  );
  const [submitError, setSubmitError] = reactExports.useState(null);
  const [journey, setJourney] = reactExports.useState(() => MOCK_JOURNEYS[id] ?? null);
  if (!journey) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-screen-md mx-auto px-4 py-16 text-center space-y-4",
        "data-ocid": "journey_detail.not_found",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-10 w-10 text-muted-foreground mx-auto" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold", children: t("journeys.details.notFound") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("journeys.details.notFoundDesc") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/journeys", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              className: "mt-2",
              "data-ocid": "journey_detail.back_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4 mr-2" }),
                t("common.back")
              ]
            }
          ) })
        ]
      }
    );
  }
  const isCompleted = journey.status === "completed";
  const canReview = isCompleted && !journey.hasReview;
  const textValid = reviewText.trim().length >= 20;
  async function handleMarkComplete() {
    setIsCompleting(true);
    setCompleteError(null);
    try {
      if (actor && "markJourneyComplete" in actor) {
        await actor.markJourneyComplete(journey.id);
      }
      setJourney(
        (prev) => prev ? { ...prev, status: "completed", completedAt: Date.now() } : prev
      );
    } catch {
      setCompleteError(t("common.error"));
    } finally {
      setIsCompleting(false);
    }
  }
  async function handleSubmitReview() {
    if (!textValid || rating === 0) return;
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      if (actor && "submitReview" in actor) {
        const reviewPayload = {
          routeId: journey.routeId,
          journeyId: journey.id,
          rating,
          content: reviewText
        };
        await actor.submitReview(reviewPayload);
      }
      setSubmitState("success");
      setJourney((prev) => prev ? { ...prev, hasReview: true } : prev);
    } catch {
      setSubmitState("error");
      setSubmitError(t("common.error"));
    } finally {
      setIsSubmitting(false);
    }
  }
  const statusKey = journey.status === "in_progress" ? "journeys.inProgress" : `journeys.${journey.status}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-screen-md mx-auto px-4 py-6 space-y-6",
      "data-ocid": "journey_detail.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -8 },
            animate: { opacity: 1, y: 0 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: "/journeys",
                  className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 mb-4",
                  "data-ocid": "journey_detail.back_link",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
                    t("common.back")
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-bold text-foreground", children: t("journeys.details.title") })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.08 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Card,
              {
                className: "card-elevated overflow-hidden",
                "data-ocid": "journey_detail.card",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-primary/8 px-5 py-4 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 flex-wrap", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-xl bg-primary/15 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-5 w-5 text-primary" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground truncate", children: journey.routeName }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-0.5", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Ticket, { className: "h-3.5 w-3.5 text-muted-foreground flex-shrink-0" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono truncate", children: journey.ticketNumber })
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        className: `shrink-0 border font-medium ${STATUS_STYLE[journey.status] ?? STATUS_STYLE.pending}`,
                        "data-ocid": "journey_detail.status_badge",
                        children: t(statusKey)
                      }
                    )
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 space-y-5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-stretch gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1 pt-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 w-2.5 rounded-full border-2 border-muted-foreground" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 w-px border-l-2 border-dashed border-muted-foreground/30 min-h-[36px]" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 w-2.5 rounded-full bg-primary border-2 border-primary" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col justify-between gap-4 min-w-0 flex-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("journeys.details.from") }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground flex items-center gap-1.5 mt-0.5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5 flex-shrink-0 text-muted-foreground" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: journey.from })
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("journeys.details.to") }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground flex items-center gap-1.5 mt-0.5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5 flex-shrink-0 text-primary" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: journey.to })
                          ] })
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 sm:grid-cols-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarClock, { className: "h-3.5 w-3.5" }),
                          t("journeys.details.scheduledDate")
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: new Date(journey.departureTime).toLocaleString() })
                      ] }),
                      isCompleted && journey.completedAt && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "h-3.5 w-3.5" }),
                          t("journeys.details.completedDate")
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: new Date(journey.completedAt).toLocaleString() })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5" }),
                          t("journeys.details.duration")
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground", children: [
                          Math.round(
                            Math.abs(journey.arrivalTime - journey.departureTime) / 6e4
                          ),
                          " ",
                          t("common.minutes")
                        ] })
                      ] })
                    ] }),
                    !isCompleted && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "pt-1 space-y-2",
                        "data-ocid": "journey_detail.mark_complete_section",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Button,
                            {
                              className: "w-full gap-2",
                              onClick: handleMarkComplete,
                              disabled: isCompleting,
                              "data-ocid": "journey_detail.mark_complete_button",
                              children: [
                                isCompleting ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-4 rounded-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }),
                                isCompleting ? t("common.loading") : t("journeys.details.markComplete")
                              ]
                            }
                          ),
                          completeError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "text-xs text-destructive text-center",
                              "data-ocid": "journey_detail.complete_error_state",
                              children: completeError
                            }
                          )
                        ]
                      }
                    )
                  ] })
                ]
              }
            )
          }
        ),
        isCompleted && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.18 },
            "data-ocid": "journey_detail.review_section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Card,
              {
                className: "card-elevated",
                "data-ocid": "journey_detail.review_card",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-display font-semibold flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-5 w-5 text-accent" }),
                    journey.hasReview ? t("journeys.details.yourReviewTitle") : t("journeys.details.leaveReview")
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "space-y-4", children: journey.hasReview && submitState !== "success" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center gap-2 text-sm text-secondary",
                      "data-ocid": "journey_detail.review_submitted_state",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 fill-secondary/20 text-secondary" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("routes.reviews.editWindow") }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Link,
                          {
                            to: "/routes/$id",
                            params: { id: journey.routeId },
                            className: "underline underline-offset-2 font-medium hover:text-primary transition-colors duration-200",
                            "data-ocid": "journey_detail.view_route_link",
                            children: t("journeys.details.viewOnRoute")
                          }
                        )
                      ]
                    }
                  ) : submitState === "success" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0, scale: 0.95 },
                      animate: { opacity: 1, scale: 1 },
                      className: "text-center py-8 space-y-3",
                      "data-ocid": "journey_detail.review_success_state",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 w-14 rounded-full bg-secondary/20 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-7 w-7 text-secondary" }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: t("routes.reviews.submitSuccess") }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("routes.reviews.editWindow") }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/routes/$id", params: { id: journey.routeId }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            variant: "outline",
                            size: "sm",
                            className: "mt-2",
                            "data-ocid": "journey_detail.view_route_button",
                            children: t("journeys.details.viewOnRoute")
                          }
                        ) })
                      ]
                    }
                  ) : canReview ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground", children: t("routes.reviews.yourRating") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(StarPicker, { value: rating, onChange: setRating })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground", children: t("routes.reviews.yourReview") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Textarea,
                        {
                          value: reviewText,
                          onChange: (e) => setReviewText(e.target.value),
                          placeholder: t("routes.reviews.reviewPlaceholder"),
                          className: "min-h-[110px] text-sm resize-none",
                          "data-ocid": "journey_detail.review_textarea"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("routes.reviews.minChars") }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "p",
                          {
                            className: `text-xs font-mono ${reviewText.trim().length >= 20 ? "text-secondary" : "text-muted-foreground"}`,
                            children: [
                              reviewText.trim().length,
                              "/20"
                            ]
                          }
                        )
                      ] })
                    ] }),
                    submitState === "error" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "p",
                      {
                        className: "text-xs text-destructive flex items-center gap-1",
                        "data-ocid": "journey_detail.review_error_state",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-3.5 w-3.5" }),
                          submitError
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        className: "w-full gap-2",
                        disabled: rating === 0 || !textValid || isSubmitting,
                        onClick: handleSubmitReview,
                        "data-ocid": "journey_detail.submit_review_button",
                        children: [
                          isSubmitting ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-4 rounded-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-4 w-4" }),
                          isSubmitting ? t("common.loading") : t("routes.reviews.submit")
                        ]
                      }
                    )
                  ] }) : null })
                ]
              }
            )
          }
        )
      ]
    }
  );
}
export {
  JourneyDetailPage as default
};
