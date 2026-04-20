import { c as createLucideIcon, u as useTranslation, r as reactExports, a as useNotificationStore, j as jsxRuntimeExports, m as motion, B as Bell, b as Button, d as Badge, e as useUserStore, C as Card, f as CardHeader, g as CardTitle, h as CardContent } from "./index-BrD_Msj2.js";
import { X, L as Label } from "./label-DyzQ9dxA.js";
import { S as Separator } from "./separator-CdaOf_xy.js";
import { S as Switch } from "./switch-DkPiDF5d.js";
import { T as Tabs, a as TabsList, b as TabsTrigger } from "./tabs-BotrGmYA.js";
import { T as Trash2 } from "./trash-2-DRunBi4n.js";
import { A as AnimatePresence } from "./index-DXd4hhu0.js";
import { C as Clock } from "./clock-CUCilSY9.js";
import { C as CircleCheck } from "./circle-check-tCwrj5hz.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  ["circle", { cx: "12", cy: "13", r: "8", key: "3y4lt7" }],
  ["path", { d: "M12 9v4l2 2", key: "1c63tq" }],
  ["path", { d: "M5 3 2 6", key: "18tl5t" }],
  ["path", { d: "m22 6-3-3", key: "1opdir" }],
  ["path", { d: "M6.38 18.7 4 21", key: "17xu3x" }],
  ["path", { d: "M17.64 18.67 20 21", key: "kv2oe2" }]
];
const AlarmClock = createLucideIcon("alarm-clock", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742",
      key: "178tsu"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  ["path", { d: "M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05", key: "1hqiys" }]
];
const BellOff = createLucideIcon("bell-off", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
  ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
];
const CheckCheck = createLucideIcon("check-check", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
];
const Info = createLucideIcon("info", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M20 7h-9", key: "3s1dr2" }],
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
];
const Settings2 = createLucideIcon("settings-2", __iconNode$1);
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
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode);
const FILTER_TABS = [
  { key: "all", i18nKey: "notifications.filter.all" },
  { key: "booking_confirmed", i18nKey: "notifications.filter.booking" },
  { key: "booking_cancelled", i18nKey: "notifications.filter.cancellation" },
  { key: "schedule_change", i18nKey: "notifications.filter.schedule" },
  { key: "journey_reminder", i18nKey: "notifications.filter.reminder" },
  { key: "promotional", i18nKey: "notifications.filter.promo" }
];
const TYPE_CONFIG = {
  booking_confirmed: {
    Icon: CircleCheck,
    colorClass: "text-secondary",
    bgClass: "bg-secondary/15",
    badgeClass: "border-secondary/40 text-secondary"
  },
  booking_cancelled: {
    Icon: CircleX,
    colorClass: "text-destructive",
    bgClass: "bg-destructive/10",
    badgeClass: "border-destructive/40 text-destructive"
  },
  schedule_change: {
    Icon: Clock,
    colorClass: "text-accent",
    bgClass: "bg-accent/15",
    badgeClass: "border-accent/40 text-accent"
  },
  journey_reminder: {
    Icon: AlarmClock,
    colorClass: "text-primary",
    bgClass: "bg-primary/10",
    badgeClass: "border-primary/40 text-primary"
  },
  promotional: {
    Icon: Tag,
    colorClass: "text-chart-4",
    bgClass: "bg-chart-4/10",
    badgeClass: "border-chart-4/40 text-chart-4"
  }
};
const PREF_KEYS = [
  {
    key: "bookingUpdates",
    i18nKey: "notifications.preferences.bookingUpdates"
  },
  {
    key: "scheduleChanges",
    i18nKey: "notifications.preferences.scheduleChanges"
  },
  { key: "reminders", i18nKey: "notifications.preferences.reminders" },
  {
    key: "promotions",
    i18nKey: "notifications.preferences.promotions"
  }
];
function useRelativeTime() {
  const { t } = useTranslation();
  return reactExports.useCallback(
    (ts) => {
      const m = Math.floor((Date.now() - ts) / 6e4);
      if (m < 1) return t("notifications.justNow");
      if (m < 60) return t("notifications.minutesAgo", { count: m });
      const h = Math.floor(m / 60);
      if (h < 24) return t("notifications.hoursAgo", { count: h });
      return t("notifications.daysAgo", { count: Math.floor(h / 24) });
    },
    [t]
  );
}
function NotificationCard({
  id,
  type,
  title,
  message,
  timestamp,
  isRead,
  index
}) {
  const { t } = useTranslation();
  const { markAsRead, removeNotification } = useNotificationStore();
  const formatTime = useRelativeTime();
  const cfg = TYPE_CONFIG[type];
  const { Icon } = cfg;
  const pos = index + 1;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      layout: true,
      initial: { opacity: 0, y: 10 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, x: -16, transition: { duration: 0.18 } },
      transition: { duration: 0.22, delay: Math.min(index * 0.04, 0.3) },
      "data-ocid": `notifications.item.${pos}`,
      onClick: () => {
        if (!isRead) markAsRead(id);
      },
      className: `
        group relative flex items-start gap-3 p-4 rounded-xl border cursor-pointer
        transition-all duration-200 hover:shadow-md
        ${isRead ? "bg-card border-border" : "bg-card border-primary/25 shadow-sm hover:border-primary/45"}
      `,
      children: [
        !isRead && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "absolute top-3.5 right-10 w-2 h-2 rounded-full bg-primary",
            "aria-label": t("notifications.unread")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-md hover:bg-muted",
            onClick: (e) => {
              e.stopPropagation();
              removeNotification(id);
            },
            "aria-label": t("common.close"),
            "data-ocid": `notifications.remove_button.${pos}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5 text-muted-foreground" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${cfg.bgClass}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-4.5 h-4.5 ${cfg.colorClass}`, "aria-hidden": true })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 pr-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: `text-[11px] font-medium shrink-0 ${cfg.badgeClass}`,
                "data-ocid": `notifications.type_badge.${pos}`,
                children: t(`notifications.types.${type}`)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground", children: formatTime(timestamp) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: `text-sm font-semibold leading-snug truncate ${isRead ? "text-muted-foreground" : "text-foreground"}`,
              children: title
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5 line-clamp-2 break-words", children: message })
        ] })
      ]
    }
  );
}
function PreferencesPanel({ onClose }) {
  const { t } = useTranslation();
  const { preferences, setNotificationPref } = useUserStore();
  const prefs = preferences.notificationPrefs;
  const [saved, setSaved] = reactExports.useState(false);
  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: "border-primary/20",
      "data-ocid": "notifications.preferences.panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-2 flex-row items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Settings2, { className: "w-4 h-4 text-muted-foreground", "aria-hidden": true }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-sm", children: t("notifications.preferences.title") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              className: "h-7 w-7 -mr-1",
              onClick: onClose,
              "aria-label": t("common.close"),
              "data-ocid": "notifications.preferences.close_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3 pt-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          PREF_KEYS.map(({ key, i18nKey }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: `pref-${key}`,
                className: "text-sm cursor-pointer flex-1",
                children: t(i18nKey)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Switch,
              {
                id: `pref-${key}`,
                checked: prefs[key],
                onCheckedChange: (v) => setNotificationPref(key, v),
                "data-ocid": `notifications.pref_${key}.switch`,
                "aria-label": t(i18nKey)
              }
            )
          ] }, key)),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 rounded-lg bg-muted/50 p-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Info,
              {
                className: "w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5",
                "aria-hidden": true
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: t("notifications.preferences.deliveryNote") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              className: "w-full",
              onClick: handleSave,
              "data-ocid": "notifications.preferences.save_button",
              children: saved ? t("notifications.preferences.saved") : t("common.save")
            }
          )
        ] })
      ]
    }
  );
}
function NotificationsPage() {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = reactExports.useState("all");
  const [showPrefs, setShowPrefs] = reactExports.useState(false);
  const { notifications, unreadCount, markAllAsRead, clearRead } = useNotificationStore();
  const filtered = activeFilter === "all" ? notifications : notifications.filter((n) => n.type === activeFilter);
  const hasUnread = unreadCount > 0;
  const hasRead = notifications.some((n) => n.read);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-screen-lg mx-auto px-4 py-6 space-y-6",
      "data-ocid": "notifications.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -8 },
            animate: { opacity: 1, y: 0 },
            className: "flex items-start justify-between gap-4 flex-wrap",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-10 w-10 rounded-xl bg-primary/10 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "h-5 w-5 text-primary", "aria-hidden": true }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-bold text-foreground", children: t("notifications.title") }),
                  hasUnread && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("header.unreadNotifications", { count: unreadCount }) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    onClick: () => setShowPrefs((v) => !v),
                    "data-ocid": "notifications.preferences.open_modal_button",
                    className: "gap-1.5",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Settings2, { className: "w-4 h-4", "aria-hidden": true }),
                      t("notifications.preferences.title")
                    ]
                  }
                ),
                hasUnread && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    onClick: markAllAsRead,
                    "data-ocid": "notifications.mark_all_read_button",
                    className: "gap-1.5",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { className: "w-4 h-4", "aria-hidden": true }),
                      t("notifications.markAllRead")
                    ]
                  }
                ),
                hasRead && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    onClick: clearRead,
                    "data-ocid": "notifications.clear_read_button",
                    className: "gap-1.5 text-destructive hover:text-destructive",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4", "aria-hidden": true }),
                      t("notifications.clearRead")
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-6 items-start", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Tabs,
              {
                value: activeFilter,
                onValueChange: (v) => setActiveFilter(v),
                "data-ocid": "notifications.filter.tab",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(TabsList, { className: "flex flex-wrap h-auto gap-1 bg-muted/50 p-1 w-full", children: FILTER_TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  TabsTrigger,
                  {
                    value: tab.key,
                    className: "text-xs flex-1 min-w-fit",
                    "data-ocid": `notifications.filter.${tab.key}`,
                    children: t(tab.i18nKey)
                  },
                  tab.key
                )) })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5", "data-ocid": "notifications.list", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: filtered.length > 0 ? filtered.map((n, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              NotificationCard,
              {
                id: n.id,
                type: n.type,
                title: n.title,
                message: n.message,
                timestamp: n.timestamp,
                isRead: n.read,
                index: idx
              },
              n.id
            )) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
                exit: { opacity: 0 },
                transition: { duration: 0.25 },
                className: "flex flex-col items-center justify-center py-20 text-center gap-4",
                "data-ocid": "notifications.empty_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    BellOff,
                    {
                      className: "w-7 h-7 text-muted-foreground",
                      "aria-hidden": true
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-semibold text-foreground", children: t("notifications.empty") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 max-w-xs", children: t("notifications.emptyDesc") })
                  ] })
                ]
              },
              "empty"
            ) }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: showPrefs ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 8 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -8 },
              transition: { duration: 0.2 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(PreferencesPanel, { onClose: () => setShowPrefs(false) })
            },
            "prefs"
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              exit: { opacity: 0 },
              transition: { duration: 0.15 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setShowPrefs(true),
                  "data-ocid": "notifications.preferences.hint_button",
                  className: "w-full flex items-center gap-3 p-4 rounded-xl border border-dashed border-border bg-muted/20 hover:bg-muted/40 transition-colors text-left",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Settings2,
                      {
                        className: "w-5 h-5 text-muted-foreground shrink-0",
                        "aria-hidden": true
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: t("notifications.preferences.title") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: t("notifications.preferences.hint") })
                    ] })
                  ]
                }
              )
            },
            "hint"
          ) }) })
        ] })
      ]
    }
  );
}
export {
  NotificationsPage as default
};
