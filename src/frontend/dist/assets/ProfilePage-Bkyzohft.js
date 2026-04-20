import { c as createLucideIcon, u as useTranslation, a7 as useInternetIdentity, e as useUserStore, U as useBackend, a8 as useQueryClient, r as reactExports, V as useQuery, a9 as useMutation, j as jsxRuntimeExports, m as motion, aa as User, C as Card, f as CardHeader, g as CardTitle, h as CardContent, d as Badge, b as Button, ab as ThemeToggle, ac as Globe, ad as LanguageSelector, B as Bell, X as Skeleton, k as ue } from "./index-BrD_Msj2.js";
import { S as Separator } from "./separator-CdaOf_xy.js";
import { S as Switch } from "./switch-DkPiDF5d.js";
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
      d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
      key: "e79jfc"
    }
  ],
  ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
  ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
  ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
  ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }]
];
const Palette = createLucideIcon("palette", __iconNode$1);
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
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode);
const DEFAULT_NOTIF_PREFS = {
  bookingConfirm: true,
  cancellation: true,
  scheduleChange: true,
  journeyReminder: true,
  promo: false
};
const NOTIF_PREF_KEYS = [
  {
    key: "bookingConfirm",
    labelKey: "profile.notif.bookingConfirm",
    descKey: "profile.notif.bookingConfirmDesc"
  },
  {
    key: "cancellation",
    labelKey: "profile.notif.cancellation",
    descKey: "profile.notif.cancellationDesc"
  },
  {
    key: "scheduleChange",
    labelKey: "profile.notif.scheduleChange",
    descKey: "profile.notif.scheduleChangeDesc"
  },
  {
    key: "journeyReminder",
    labelKey: "profile.notif.journeyReminder",
    descKey: "profile.notif.journeyReminderDesc"
  },
  {
    key: "promo",
    labelKey: "profile.notif.promo",
    descKey: "profile.notif.promoDesc"
  }
];
function ProfilePage() {
  const { t } = useTranslation();
  const { loginStatus, login, clear } = useInternetIdentity();
  const { isAuthenticated, principalId, preferences } = useUserStore();
  const { actor, isFetching } = useBackend();
  const queryClient = useQueryClient();
  const principalShort = principalId ? `${principalId.slice(0, 10)}...${principalId.slice(-5)}` : null;
  const [notifPrefs, setNotifPrefs] = reactExports.useState(DEFAULT_NOTIF_PREFS);
  const [dirty, setDirty] = reactExports.useState(false);
  const { data: savedPrefs, isLoading: prefsLoading } = useQuery({
    queryKey: ["myPrefs"],
    queryFn: async () => {
      if (!actor) return null;
      const result = await actor.getMyPrefs();
      return result ?? null;
    },
    enabled: !!actor && !isFetching
  });
  reactExports.useEffect(() => {
    if (savedPrefs == null ? void 0 : savedPrefs.notifPrefs) {
      setNotifPrefs(savedPrefs.notifPrefs);
      setDirty(false);
    }
  }, [savedPrefs]);
  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      await actor.savePrefs({
        language: preferences.language,
        theme: preferences.theme,
        notifPrefs
      });
    },
    onSuccess: () => {
      ue.success(t("profile.prefsSaved"));
      setDirty(false);
      queryClient.invalidateQueries({ queryKey: ["myPrefs"] });
    },
    onError: () => {
      ue.error(t("common.error"));
    }
  });
  function toggleNotif(key, value) {
    setNotifPrefs((prev) => ({ ...prev, [key]: value }));
    setDirty(true);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-screen-md mx-auto px-4 py-6 space-y-6",
      "data-ocid": "profile.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -10 },
            animate: { opacity: 1, y: 0 },
            className: "flex items-center gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-10 w-10 rounded-xl bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-5 w-5 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-bold", children: t("nav.profile") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("profile.subtitle") })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.1 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "profile.identity_card", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-4 w-4 text-primary" }),
                t("auth.myAccount")
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "space-y-4", children: isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-6 w-6 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: t("auth.signedInAs") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono truncate", children: principalShort })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "status-badge bg-secondary/15 text-secondary flex-shrink-0", children: t("profile.active") })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    className: "w-full gap-2 text-destructive border-destructive/30 hover:bg-destructive/5 transition-smooth",
                    onClick: () => clear(),
                    "data-ocid": "profile.logout_button",
                    children: t("header.logout")
                  }
                )
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "text-center py-4 space-y-3",
                  "data-ocid": "profile.signed_out_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("auth.signInPrompt") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        className: "gap-2 transition-smooth",
                        onClick: () => login(),
                        disabled: loginStatus === "logging-in",
                        "data-ocid": "profile.login_button",
                        children: loginStatus === "logging-in" ? t("header.connecting") : t("auth.signInWithII")
                      }
                    )
                  ]
                }
              ) })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.15 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "profile.appearance_card", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Palette, { className: "h-4 w-4 text-accent" }),
                t("profile.appearance")
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "space-y-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: t("header.toggleTheme") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("profile.themeDesc") })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeToggle, {})
              ] }) })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.2 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "profile.language_card", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "h-4 w-4 text-secondary" }),
                t("header.selectLanguage")
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: t(`language.${preferences.language}`) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("profile.languageDesc") })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(LanguageSelector, {})
              ] }) })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.25 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "profile.notif_card", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "h-4 w-4 text-chart-4" }),
                  t("notifications.preferences.title")
                ] }),
                dirty && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "status-badge bg-accent/15 text-accent text-xs", children: t("profile.unsavedChanges") })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "space-y-1", children: prefsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "space-y-4",
                  "data-ocid": "profile.notif_prefs.loading_state",
                  children: [1, 2, 3, 4, 5].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-36" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-52" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-10 rounded-full" })
                  ] }, k))
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                NOTIF_PREF_KEYS.map(({ key, labelKey, descKey }, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between py-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1 pr-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: t(labelKey) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: t(descKey) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Switch,
                      {
                        checked: notifPrefs[key],
                        onCheckedChange: (val) => toggleNotif(key, val),
                        "data-ocid": `profile.notif_toggle.${key}`,
                        "aria-label": t(labelKey)
                      }
                    )
                  ] }),
                  idx < NOTIF_PREF_KEYS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {})
                ] }, key)),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    className: "w-full gap-2 transition-smooth",
                    onClick: () => saveMutation.mutate(),
                    disabled: saveMutation.isPending || !dirty,
                    "data-ocid": "profile.save_prefs_button",
                    children: saveMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" }),
                      t("common.loading")
                    ] }) : t("profile.savePrefs")
                  }
                ) }),
                saveMutation.isSuccess && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-center text-secondary",
                    "data-ocid": "profile.save_prefs.success_state",
                    children: t("profile.prefsSaved")
                  }
                )
              ] }) })
            ] })
          }
        )
      ]
    }
  );
}
export {
  ProfilePage as default
};
