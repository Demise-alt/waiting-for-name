import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { useBackend } from "@/hooks/useBackend";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bell, Globe, Palette, Shield, User } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { LanguageSelector } from "../components/LanguageSelector";
import { ThemeToggle } from "../components/ThemeToggle";
import { useUserStore } from "../stores/useUserStore";

interface NotifPrefs {
  bookingConfirm: boolean;
  cancellation: boolean;
  scheduleChange: boolean;
  journeyReminder: boolean;
  promo: boolean;
}

interface BackendUserPrefs {
  language: { __kind__: string };
  theme: { __kind__: string };
  notifPrefs: NotifPrefs;
}

const DEFAULT_NOTIF_PREFS: NotifPrefs = {
  bookingConfirm: true,
  cancellation: true,
  scheduleChange: true,
  journeyReminder: true,
  promo: false,
};

const NOTIF_PREF_KEYS: Array<{
  key: keyof NotifPrefs;
  labelKey: string;
  descKey: string;
}> = [
  {
    key: "bookingConfirm",
    labelKey: "profile.notif.bookingConfirm",
    descKey: "profile.notif.bookingConfirmDesc",
  },
  {
    key: "cancellation",
    labelKey: "profile.notif.cancellation",
    descKey: "profile.notif.cancellationDesc",
  },
  {
    key: "scheduleChange",
    labelKey: "profile.notif.scheduleChange",
    descKey: "profile.notif.scheduleChangeDesc",
  },
  {
    key: "journeyReminder",
    labelKey: "profile.notif.journeyReminder",
    descKey: "profile.notif.journeyReminderDesc",
  },
  {
    key: "promo",
    labelKey: "profile.notif.promo",
    descKey: "profile.notif.promoDesc",
  },
];

export default function ProfilePage() {
  const { t } = useTranslation();
  const { loginStatus, login, clear } = useInternetIdentity();
  const { isAuthenticated, principalId, preferences } = useUserStore();
  const { actor, isFetching } = useBackend();
  const queryClient = useQueryClient();

  const principalShort = principalId
    ? `${principalId.slice(0, 10)}...${principalId.slice(-5)}`
    : null;

  const [notifPrefs, setNotifPrefs] = useState<NotifPrefs>(DEFAULT_NOTIF_PREFS);
  const [dirty, setDirty] = useState(false);

  const { data: savedPrefs, isLoading: prefsLoading } =
    useQuery<BackendUserPrefs | null>({
      queryKey: ["myPrefs"],
      queryFn: async () => {
        if (!actor) return null;
        const result = await (
          actor as unknown as {
            getMyPrefs: () => Promise<BackendUserPrefs | null>;
          }
        ).getMyPrefs();
        return result ?? null;
      },
      enabled: !!actor && !isFetching,
    });

  useEffect(() => {
    if (savedPrefs?.notifPrefs) {
      setNotifPrefs(savedPrefs.notifPrefs);
      setDirty(false);
    }
  }, [savedPrefs]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      await (
        actor as unknown as {
          savePrefs: (prefs: {
            language: string;
            theme: string;
            notifPrefs: NotifPrefs;
          }) => Promise<void>;
        }
      ).savePrefs({
        language: preferences.language,
        theme: preferences.theme,
        notifPrefs,
      });
    },
    onSuccess: () => {
      toast.success(t("profile.prefsSaved"));
      setDirty(false);
      queryClient.invalidateQueries({ queryKey: ["myPrefs"] });
    },
    onError: () => {
      toast.error(t("common.error"));
    },
  });

  function toggleNotif(key: keyof NotifPrefs, value: boolean) {
    setNotifPrefs((prev) => ({ ...prev, [key]: value }));
    setDirty(true);
  }

  return (
    <div
      className="max-w-screen-md mx-auto px-4 py-6 space-y-6"
      data-ocid="profile.page"
    >
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-primary/10">
          <User className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-display font-bold">{t("nav.profile")}</h1>
          <p className="text-xs text-muted-foreground">
            {t("profile.subtitle")}
          </p>
        </div>
      </motion.div>

      {/* Identity */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="card-elevated" data-ocid="profile.identity_card">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              {t("auth.myAccount")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-foreground">
                      {t("auth.signedInAs")}
                    </p>
                    <p className="text-xs text-muted-foreground font-mono truncate">
                      {principalShort}
                    </p>
                  </div>
                  <Badge className="status-badge bg-secondary/15 text-secondary flex-shrink-0">
                    {t("profile.active")}
                  </Badge>
                </div>
                <Separator />
                <Button
                  variant="outline"
                  className="w-full gap-2 text-destructive border-destructive/30 hover:bg-destructive/5 transition-smooth"
                  onClick={() => clear()}
                  data-ocid="profile.logout_button"
                >
                  {t("header.logout")}
                </Button>
              </>
            ) : (
              <div
                className="text-center py-4 space-y-3"
                data-ocid="profile.signed_out_state"
              >
                <p className="text-sm text-muted-foreground">
                  {t("auth.signInPrompt")}
                </p>
                <Button
                  className="gap-2 transition-smooth"
                  onClick={() => login()}
                  disabled={loginStatus === "logging-in"}
                  data-ocid="profile.login_button"
                >
                  {loginStatus === "logging-in"
                    ? t("header.connecting")
                    : t("auth.signInWithII")}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Appearance */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <Card className="card-elevated" data-ocid="profile.appearance_card">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Palette className="h-4 w-4 text-accent" />
              {t("profile.appearance")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{t("header.toggleTheme")}</p>
                <p className="text-xs text-muted-foreground">
                  {t("profile.themeDesc")}
                </p>
              </div>
              <ThemeToggle />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Language */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="card-elevated" data-ocid="profile.language_card">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Globe className="h-4 w-4 text-secondary" />
              {t("header.selectLanguage")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">
                  {t(`language.${preferences.language}`)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("profile.languageDesc")}
                </p>
              </div>
              <LanguageSelector />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Notification Preferences */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <Card className="card-elevated" data-ocid="profile.notif_card">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Bell className="h-4 w-4 text-chart-4" />
                {t("notifications.preferences.title")}
              </CardTitle>
              {dirty && (
                <Badge className="status-badge bg-accent/15 text-accent text-xs">
                  {t("profile.unsavedChanges")}
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-1">
            {prefsLoading ? (
              <div
                className="space-y-4"
                data-ocid="profile.notif_prefs.loading_state"
              >
                {[1, 2, 3, 4, 5].map((k) => (
                  <div key={k} className="flex items-center justify-between">
                    <div className="space-y-1.5">
                      <Skeleton className="h-4 w-36" />
                      <Skeleton className="h-3 w-52" />
                    </div>
                    <Skeleton className="h-6 w-10 rounded-full" />
                  </div>
                ))}
              </div>
            ) : (
              <>
                {NOTIF_PREF_KEYS.map(({ key, labelKey, descKey }, idx) => (
                  <div key={key}>
                    <div className="flex items-center justify-between py-3">
                      <div className="min-w-0 flex-1 pr-4">
                        <p className="text-sm font-medium text-foreground">
                          {t(labelKey)}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {t(descKey)}
                        </p>
                      </div>
                      <Switch
                        checked={notifPrefs[key]}
                        onCheckedChange={(val) => toggleNotif(key, val)}
                        data-ocid={`profile.notif_toggle.${key}`}
                        aria-label={t(labelKey)}
                      />
                    </div>
                    {idx < NOTIF_PREF_KEYS.length - 1 && <Separator />}
                  </div>
                ))}

                <div className="pt-4">
                  <Button
                    className="w-full gap-2 transition-smooth"
                    onClick={() => saveMutation.mutate()}
                    disabled={saveMutation.isPending || !dirty}
                    data-ocid="profile.save_prefs_button"
                  >
                    {saveMutation.isPending ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
                        {t("common.loading")}
                      </span>
                    ) : (
                      t("profile.savePrefs")
                    )}
                  </Button>
                </div>

                {saveMutation.isSuccess && (
                  <p
                    className="text-xs text-center text-secondary"
                    data-ocid="profile.save_prefs.success_state"
                  >
                    {t("profile.prefsSaved")}
                  </p>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
