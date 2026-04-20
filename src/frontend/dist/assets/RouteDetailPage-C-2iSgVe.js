import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, a4 as shimExports, a5 as useCallbackRef, a6 as useLayoutEffect2, i as cn, u as useTranslation, a1 as useParams, U as useBackend, m as motion, L as Link, Y as Bus, M as MapPin, C as Card, h as CardContent, a3 as Star, d as Badge, b as Button, X as Skeleton, f as CardHeader, g as CardTitle } from "./index-BrD_Msj2.js";
import { P as Primitive, S as Separator } from "./separator-CdaOf_xy.js";
import { A as ArrowLeft, T as Textarea, S as Send, C as CircleAlert } from "./textarea-CK8t3P5m.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z", key: "i9b6wo" }],
  ["line", { x1: "4", x2: "4", y1: "22", y2: "15", key: "1cm3nv" }]
];
const Flag = createLucideIcon("flag", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M7 10v12", key: "1qc93n" }],
  [
    "path",
    {
      d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",
      key: "emmmcr"
    }
  ]
];
const ThumbsUp = createLucideIcon("thumbs-up", __iconNode);
function createContextScope(scopeName, createContextScopeDeps = []) {
  let defaultContexts = [];
  function createContext3(rootComponentName, defaultContext) {
    const BaseContext = reactExports.createContext(defaultContext);
    BaseContext.displayName = rootComponentName + "Context";
    const index = defaultContexts.length;
    defaultContexts = [...defaultContexts, defaultContext];
    const Provider = (props) => {
      var _a;
      const { scope, children, ...context } = props;
      const Context = ((_a = scope == null ? void 0 : scope[scopeName]) == null ? void 0 : _a[index]) || BaseContext;
      const value = reactExports.useMemo(() => context, Object.values(context));
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Context.Provider, { value, children });
    };
    Provider.displayName = rootComponentName + "Provider";
    function useContext2(consumerName, scope) {
      var _a;
      const Context = ((_a = scope == null ? void 0 : scope[scopeName]) == null ? void 0 : _a[index]) || BaseContext;
      const context = reactExports.useContext(Context);
      if (context) return context;
      if (defaultContext !== void 0) return defaultContext;
      throw new Error(`\`${consumerName}\` must be used within \`${rootComponentName}\``);
    }
    return [Provider, useContext2];
  }
  const createScope = () => {
    const scopeContexts = defaultContexts.map((defaultContext) => {
      return reactExports.createContext(defaultContext);
    });
    return function useScope(scope) {
      const contexts = (scope == null ? void 0 : scope[scopeName]) || scopeContexts;
      return reactExports.useMemo(
        () => ({ [`__scope${scopeName}`]: { ...scope, [scopeName]: contexts } }),
        [scope, contexts]
      );
    };
  };
  createScope.scopeName = scopeName;
  return [createContext3, composeContextScopes(createScope, ...createContextScopeDeps)];
}
function composeContextScopes(...scopes) {
  const baseScope = scopes[0];
  if (scopes.length === 1) return baseScope;
  const createScope = () => {
    const scopeHooks = scopes.map((createScope2) => ({
      useScope: createScope2(),
      scopeName: createScope2.scopeName
    }));
    return function useComposedScopes(overrideScopes) {
      const nextScopes = scopeHooks.reduce((nextScopes2, { useScope, scopeName }) => {
        const scopeProps = useScope(overrideScopes);
        const currentScope = scopeProps[`__scope${scopeName}`];
        return { ...nextScopes2, ...currentScope };
      }, {});
      return reactExports.useMemo(() => ({ [`__scope${baseScope.scopeName}`]: nextScopes }), [nextScopes]);
    };
  };
  createScope.scopeName = baseScope.scopeName;
  return createScope;
}
function useIsHydrated() {
  return shimExports.useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}
function subscribe() {
  return () => {
  };
}
var AVATAR_NAME = "Avatar";
var [createAvatarContext] = createContextScope(AVATAR_NAME);
var [AvatarProvider, useAvatarContext] = createAvatarContext(AVATAR_NAME);
var Avatar$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAvatar, ...avatarProps } = props;
    const [imageLoadingStatus, setImageLoadingStatus] = reactExports.useState("idle");
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      AvatarProvider,
      {
        scope: __scopeAvatar,
        imageLoadingStatus,
        onImageLoadingStatusChange: setImageLoadingStatus,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Primitive.span, { ...avatarProps, ref: forwardedRef })
      }
    );
  }
);
Avatar$1.displayName = AVATAR_NAME;
var IMAGE_NAME = "AvatarImage";
var AvatarImage = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAvatar, src, onLoadingStatusChange = () => {
    }, ...imageProps } = props;
    const context = useAvatarContext(IMAGE_NAME, __scopeAvatar);
    const imageLoadingStatus = useImageLoadingStatus(src, imageProps);
    const handleLoadingStatusChange = useCallbackRef((status) => {
      onLoadingStatusChange(status);
      context.onImageLoadingStatusChange(status);
    });
    useLayoutEffect2(() => {
      if (imageLoadingStatus !== "idle") {
        handleLoadingStatusChange(imageLoadingStatus);
      }
    }, [imageLoadingStatus, handleLoadingStatusChange]);
    return imageLoadingStatus === "loaded" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Primitive.img, { ...imageProps, ref: forwardedRef, src }) : null;
  }
);
AvatarImage.displayName = IMAGE_NAME;
var FALLBACK_NAME = "AvatarFallback";
var AvatarFallback$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAvatar, delayMs, ...fallbackProps } = props;
    const context = useAvatarContext(FALLBACK_NAME, __scopeAvatar);
    const [canRender, setCanRender] = reactExports.useState(delayMs === void 0);
    reactExports.useEffect(() => {
      if (delayMs !== void 0) {
        const timerId = window.setTimeout(() => setCanRender(true), delayMs);
        return () => window.clearTimeout(timerId);
      }
    }, [delayMs]);
    return canRender && context.imageLoadingStatus !== "loaded" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Primitive.span, { ...fallbackProps, ref: forwardedRef }) : null;
  }
);
AvatarFallback$1.displayName = FALLBACK_NAME;
function resolveLoadingStatus(image, src) {
  if (!image) {
    return "idle";
  }
  if (!src) {
    return "error";
  }
  if (image.src !== src) {
    image.src = src;
  }
  return image.complete && image.naturalWidth > 0 ? "loaded" : "loading";
}
function useImageLoadingStatus(src, { referrerPolicy, crossOrigin }) {
  const isHydrated = useIsHydrated();
  const imageRef = reactExports.useRef(null);
  const image = (() => {
    if (!isHydrated) return null;
    if (!imageRef.current) {
      imageRef.current = new window.Image();
    }
    return imageRef.current;
  })();
  const [loadingStatus, setLoadingStatus] = reactExports.useState(
    () => resolveLoadingStatus(image, src)
  );
  useLayoutEffect2(() => {
    setLoadingStatus(resolveLoadingStatus(image, src));
  }, [image, src]);
  useLayoutEffect2(() => {
    const updateStatus = (status) => () => {
      setLoadingStatus(status);
    };
    if (!image) return;
    const handleLoad = updateStatus("loaded");
    const handleError = updateStatus("error");
    image.addEventListener("load", handleLoad);
    image.addEventListener("error", handleError);
    if (referrerPolicy) {
      image.referrerPolicy = referrerPolicy;
    }
    if (typeof crossOrigin === "string") {
      image.crossOrigin = crossOrigin;
    }
    return () => {
      image.removeEventListener("load", handleLoad);
      image.removeEventListener("error", handleError);
    };
  }, [image, crossOrigin, referrerPolicy]);
  return loadingStatus;
}
var Root = Avatar$1;
var Fallback = AvatarFallback$1;
function Avatar({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "avatar",
      className: cn(
        "relative flex size-8 shrink-0 overflow-hidden rounded-full",
        className
      ),
      ...props
    }
  );
}
function AvatarFallback({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Fallback,
    {
      "data-slot": "avatar-fallback",
      className: cn(
        "bg-muted flex size-full items-center justify-center rounded-full",
        className
      ),
      ...props
    }
  );
}
const MOCK_ROUTES = {
  "42": {
    id: "42",
    name: "Route 42 – Express",
    description: "Fast express service connecting the downtown business core to the university district with limited stops.",
    origin: "Downtown Station",
    destination: "University Campus",
    averageRating: 4.4,
    totalRatings: 18
  },
  "10": {
    id: "10",
    name: "Route 10 – Local",
    description: "Comprehensive local service covering Central Park, midtown stops, and the airport terminal with frequent service.",
    origin: "Central Park",
    destination: "Airport Terminal",
    averageRating: 3.9,
    totalRatings: 31
  },
  "7": {
    id: "7",
    name: "Route 7 – Direct",
    description: "Non-stop direct service between the west end business hub and the downtown business district.",
    origin: "West End Terminal",
    destination: "Business District",
    averageRating: 4.7,
    totalRatings: 11
  }
};
const MOCK_REVIEWS = [
  {
    id: "rv1",
    routeId: "42",
    journeyId: "1",
    userId: "principal-u1",
    userName: "Jane L.",
    rating: 5,
    content: "Punctual and comfortable ride. The express service is excellent — always on time and the seats are clean.",
    timestamp: Date.now() - 1e3 * 60 * 60 * 48,
    edited: false,
    helpful: 12,
    reported: false,
    trustedReviewer: true
  },
  {
    id: "rv2",
    routeId: "42",
    journeyId: "j2",
    userId: "principal-u2",
    userName: "Rathan M.",
    rating: 4,
    content: "Efficient route with a helpful driver. Slight delay at peak hours but overall great service.",
    timestamp: Date.now() - 1e3 * 60 * 60 * 72,
    edited: false,
    helpful: 8,
    reported: false,
    trustedReviewer: false
  },
  {
    id: "rv3",
    routeId: "42",
    journeyId: "j3",
    userId: "principal-u3",
    userName: "Katny C.",
    rating: 4,
    content: "Good service overall. The bus was clean and the driver was professional and courteous.",
    timestamp: Date.now() - 1e3 * 60 * 60 * 120,
    edited: true,
    helpful: 5,
    reported: false,
    trustedReviewer: false
  },
  {
    id: "rv4",
    routeId: "42",
    journeyId: "j4",
    userId: "principal-u4",
    userName: "Marco T.",
    rating: 3,
    content: "Decent service but the bus was quite crowded during rush hour. Could benefit from more frequent departures.",
    timestamp: Date.now() - 1e3 * 60 * 60 * 200,
    edited: false,
    helpful: 3,
    reported: false,
    trustedReviewer: false
  },
  {
    id: "rv5",
    routeId: "42",
    journeyId: "j5",
    userId: "principal-u5",
    userName: "Priya S.",
    rating: 5,
    content: "Consistently reliable and very clean. This is my daily commute and I am always satisfied with the service.",
    timestamp: Date.now() - 1e3 * 60 * 60 * 360,
    edited: false,
    helpful: 20,
    reported: false,
    trustedReviewer: true
  }
];
const CURRENT_USER_PRINCIPAL = "principal-u2";
const WITHIN_EDIT_WINDOW_MS = 24 * 60 * 60 * 1e3;
function StarDisplay({
  value,
  size = "sm"
}) {
  const px = size === "md" ? "h-5 w-5" : "h-4 w-4";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    Star,
    {
      className: `${px} ${s <= Math.round(value) ? "fill-accent text-accent" : "text-muted-foreground/30"}`
    },
    s
  )) });
}
function StarPicker({
  value,
  onChange
}) {
  const [hovered, setHovered] = reactExports.useState(0);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex items-center gap-1",
      "data-ocid": "route_detail.star_picker",
      children: [1, 2, 3, 4, 5].map((star) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "cursor-pointer transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded",
          onClick: () => onChange(star),
          onMouseEnter: () => setHovered(star),
          onMouseLeave: () => setHovered(0),
          "aria-label": `${star} star`,
          "data-ocid": `route_detail.star.${star}`,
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
function truncatePrincipal(userId, name) {
  if (name) return name;
  if (userId.startsWith("principal-")) return `${userId.slice(0, 16)}…`;
  if (userId.length > 12) return `${userId.slice(0, 8)}…${userId.slice(-4)}`;
  return userId;
}
function RouteDetailPage() {
  const { t } = useTranslation();
  const { id } = useParams({ from: "/routes/$id" });
  const { actor } = useBackend();
  const route = MOCK_ROUTES[id] ?? {
    name: `Route ${id}`,
    description: "",
    origin: "—",
    destination: "—",
    totalRatings: 0
  };
  const [reviews, setReviews] = reactExports.useState(MOCK_REVIEWS);
  const recentReviews = reviews.filter((r) => !r.reported).slice(0, 5);
  const avgRating = reviews.length > 0 ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const [newRating, setNewRating] = reactExports.useState(0);
  const [newText, setNewText] = reactExports.useState("");
  const [submitState, setSubmitState] = reactExports.useState("idle");
  const [submitError, setSubmitError] = reactExports.useState(null);
  const [editingId, setEditingId] = reactExports.useState(null);
  const [editRating, setEditRating] = reactExports.useState(0);
  const [editText, setEditText] = reactExports.useState("");
  const [editState, setEditState] = reactExports.useState("idle");
  const textValid = newText.trim().length >= 20;
  const editTextValid = editText.trim().length >= 20;
  function openEdit(review) {
    setEditingId(review.id);
    setEditRating(review.rating);
    setEditText(review.content);
    setEditState("idle");
  }
  async function handleSubmitReview() {
    if (!textValid || newRating === 0) return;
    setSubmitState("submitting");
    setSubmitError(null);
    try {
      if (actor && "submitReview" in actor) {
        await actor.submitReview({
          routeId: id,
          rating: newRating,
          content: newText
        });
      }
      const newReview = {
        id: `rv_new_${Date.now().toString()}`,
        routeId: id,
        journeyId: "current",
        userId: CURRENT_USER_PRINCIPAL,
        userName: "You",
        rating: newRating,
        content: newText,
        timestamp: Date.now(),
        edited: false,
        helpful: 0,
        reported: false,
        trustedReviewer: false
      };
      setReviews((prev) => [newReview, ...prev]);
      setSubmitState("success");
    } catch {
      setSubmitState("error");
      setSubmitError(t("common.error"));
    }
  }
  async function handleEditReview(reviewId) {
    if (!editTextValid || editRating === 0) return;
    setEditState("submitting");
    try {
      if (actor && "editReview" in actor) {
        await actor.editReview(reviewId, {
          rating: editRating,
          text: editText
        });
      }
      setReviews(
        (prev) => prev.map(
          (r) => r.id === reviewId ? { ...r, rating: editRating, content: editText, edited: true } : r
        )
      );
      setEditState("success");
      setEditingId(null);
    } catch {
      setEditState("error");
    }
  }
  async function handleReport(reviewId) {
    try {
      if (actor && "reportReview" in actor) {
        await actor.reportReview(reviewId);
      }
      setReviews(
        (prev) => prev.map(
          (r) => r.id === reviewId ? { ...r, reportCount: (r.helpful ?? 0) + 1 } : r
        )
      );
    } catch {
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-screen-lg mx-auto px-4 py-6 space-y-6",
      "data-ocid": "route_detail.page",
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
                  "data-ocid": "route_detail.back_link",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
                    t("common.back")
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-5 w-5 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-bold text-foreground truncate", children: route.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5 flex-wrap", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5" }),
                      route.origin
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "→" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5" }),
                      route.destination
                    ] })
                  ] })
                ] })
              ] }),
              route.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-3 leading-relaxed max-w-2xl", children: route.description })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 8 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.08 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Card,
                  {
                    className: "card-elevated bg-gradient-to-r from-primary/5 to-accent/5 border-primary/10",
                    "data-ocid": "route_detail.rating_banner",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 flex items-center gap-6", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center flex-shrink-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-4xl font-display font-bold text-foreground leading-none", children: avgRating.toFixed(1) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1.5 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StarDisplay, { value: avgRating, size: "md" }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1.5", children: [
                          route.totalRatings,
                          " ",
                          t("routes.reviews.totalReviews")
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0 space-y-1.5", children: [5, 4, 3, 2, 1].map((star) => {
                        const count = reviews.filter(
                          (r) => r.rating === star
                        ).length;
                        const pct = reviews.length > 0 ? count / reviews.length * 100 : 0;
                        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: "flex items-center gap-2 text-xs",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground w-3 text-right", children: star }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-3 w-3 text-accent fill-accent flex-shrink-0" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  className: "h-full bg-accent rounded-full transition-all duration-500",
                                  style: { width: `${pct}%` }
                                }
                              ) }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground w-3", children: count })
                            ]
                          },
                          star
                        );
                      }) })
                    ] })
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "route_detail.reviews_list", children: recentReviews.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { delay: 0.15 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Card,
                  {
                    className: "card-subtle",
                    "data-ocid": "route_detail.reviews.empty_state",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "py-12 text-center space-y-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-10 w-10 text-muted-foreground/30 mx-auto" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: t("routes.reviews.noReviews") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("routes.reviews.noReviewsDesc") })
                    ] })
                  }
                )
              }
            ) : recentReviews.map((review, idx) => {
              const isOwn = review.userId === CURRENT_USER_PRINCIPAL;
              const canEdit = isOwn && Date.now() - review.timestamp < WITHIN_EDIT_WINDOW_MS;
              const isEditing = editingId === review.id;
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, y: 8 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: idx * 0.07 + 0.12 },
                  "data-ocid": `route_detail.review.${idx + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Card,
                    {
                      className: `card-subtle ${isOwn ? "border-primary/20" : ""}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "h-9 w-9 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary text-xs font-semibold", children: (review.userName || review.userId).slice(0, 2).toUpperCase() }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: truncatePrincipal(
                              review.userId,
                              review.userName
                            ) }),
                            isOwn && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "status-badge bg-primary/10 text-primary text-[10px] py-0.5 border border-primary/20", children: t("routes.reviews.you") }),
                            review.trustedReviewer && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "status-badge bg-secondary/15 text-secondary text-[10px] gap-1 py-0.5", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-2.5 w-2.5" }),
                              t("routes.reviews.trustedReviewer")
                            ] }),
                            review.edited && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground italic", children: t("routes.reviews.edited") })
                          ] }),
                          !isEditing && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5 mb-2", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(StarDisplay, { value: review.rating }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: new Date(
                              review.timestamp
                            ).toLocaleDateString() })
                          ] }),
                          isEditing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 space-y-3", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("routes.reviews.yourRating") }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                StarPicker,
                                {
                                  value: editRating,
                                  onChange: setEditRating
                                }
                              )
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Textarea,
                              {
                                value: editText,
                                onChange: (e) => setEditText(e.target.value),
                                className: "min-h-[90px] text-sm resize-none",
                                "data-ocid": `route_detail.edit_textarea.${idx + 1}`
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "p",
                              {
                                className: `text-xs text-right font-mono ${editText.trim().length >= 20 ? "text-secondary" : "text-muted-foreground"}`,
                                children: [
                                  editText.trim().length,
                                  "/20"
                                ]
                              }
                            ),
                            editState === "error" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "p",
                              {
                                className: "text-xs text-destructive",
                                "data-ocid": `route_detail.edit_error_state.${idx + 1}`,
                                children: t("common.error")
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                Button,
                                {
                                  size: "sm",
                                  className: "gap-1.5 text-xs",
                                  disabled: !editTextValid || editRating === 0 || editState === "submitting",
                                  onClick: () => handleEditReview(review.id),
                                  "data-ocid": `route_detail.save_edit_button.${idx + 1}`,
                                  children: [
                                    editState === "submitting" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-3 rounded-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-3.5 w-3.5" }),
                                    t("common.save")
                                  ]
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Button,
                                {
                                  size: "sm",
                                  variant: "ghost",
                                  className: "text-xs",
                                  onClick: () => setEditingId(null),
                                  "data-ocid": `route_detail.cancel_edit_button.${idx + 1}`,
                                  children: t("common.cancel")
                                }
                              )
                            ] })
                          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: review.content }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-3 flex-wrap", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                Button,
                                {
                                  variant: "ghost",
                                  size: "sm",
                                  className: "h-7 gap-1.5 text-xs text-muted-foreground hover:text-foreground",
                                  "data-ocid": `route_detail.helpful_button.${idx + 1}`,
                                  children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(ThumbsUp, { className: "h-3.5 w-3.5" }),
                                    t("routes.reviews.helpful"),
                                    " (",
                                    review.helpful,
                                    ")"
                                  ]
                                }
                              ),
                              canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                Button,
                                {
                                  variant: "ghost",
                                  size: "sm",
                                  className: "h-7 gap-1.5 text-xs text-primary hover:text-primary/80",
                                  onClick: () => openEdit(review),
                                  "data-ocid": `route_detail.edit_button.${idx + 1}`,
                                  children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-3.5 w-3.5" }),
                                    t("common.edit")
                                  ]
                                }
                              ),
                              !isOwn && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                Button,
                                {
                                  variant: "ghost",
                                  size: "sm",
                                  className: "h-7 gap-1.5 text-xs text-muted-foreground hover:text-destructive",
                                  onClick: () => handleReport(review.id),
                                  "data-ocid": `route_detail.report_button.${idx + 1}`,
                                  children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(Flag, { className: "h-3.5 w-3.5" }),
                                    t("routes.reviews.report")
                                  ]
                                }
                              ),
                              isOwn && !canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground italic ml-1", children: t("routes.reviews.editExpired") })
                            ] })
                          ] })
                        ] })
                      ] }) })
                    }
                  )
                },
                review.id
              );
            }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, x: 12 },
              animate: { opacity: 1, x: 0 },
              transition: { delay: 0.18 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Card,
                {
                  className: "card-elevated sticky top-6",
                  "data-ocid": "route_detail.write_review_panel",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4 text-accent" }),
                      t("routes.reviews.writeReview")
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "space-y-4", children: submitState === "success" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.div,
                      {
                        initial: { opacity: 0, scale: 0.95 },
                        animate: { opacity: 1, scale: 1 },
                        className: "text-center py-6 space-y-2",
                        "data-ocid": "route_detail.review_success_state",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-full bg-secondary/20 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-6 w-6 text-secondary fill-secondary" }) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: t("routes.reviews.submitSuccess") }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("routes.reviews.editWindow") })
                        ]
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground", children: t("routes.reviews.yourRating") }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(StarPicker, { value: newRating, onChange: setNewRating })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground", children: t("routes.reviews.yourReview") }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Textarea,
                          {
                            value: newText,
                            onChange: (e) => setNewText(e.target.value),
                            placeholder: t("routes.reviews.reviewPlaceholder"),
                            className: "min-h-[120px] text-sm resize-none",
                            "data-ocid": "route_detail.review_textarea"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("routes.reviews.minChars") }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "p",
                            {
                              className: `text-xs font-mono ${newText.trim().length >= 20 ? "text-secondary" : "text-muted-foreground"}`,
                              children: [
                                newText.trim().length,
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
                          "data-ocid": "route_detail.review_error_state",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-3.5 w-3.5" }),
                            submitError
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          className: "w-full gap-2 transition-colors duration-200",
                          disabled: newRating === 0 || !textValid || submitState === "submitting",
                          onClick: handleSubmitReview,
                          "data-ocid": "route_detail.submit_review_button",
                          children: [
                            submitState === "submitting" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-4 rounded-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-4 w-4" }),
                            submitState === "submitting" ? t("common.loading") : t("routes.reviews.submit")
                          ]
                        }
                      )
                    ] }) })
                  ]
                }
              )
            }
          )
        ] })
      ]
    }
  );
}
export {
  RouteDetailPage as default
};
