import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AlarmClock,
  Bell,
  BellOff,
  CheckCheck,
  CheckCircle2,
  Clock,
  Info,
  Settings2,
  Tag,
  Trash2,
  X,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNotificationStore } from "../stores/useNotificationStore";
import { useUserStore } from "../stores/useUserStore";
import type { NotificationType } from "../types/backend";

// ─── Constants ────────────────────────────────────────────────────────────────

type FilterTab = "all" | NotificationType;

const FILTER_TABS: { key: FilterTab; i18nKey: string }[] = [
  { key: "all", i18nKey: "notifications.filter.all" },
  { key: "booking_confirmed", i18nKey: "notifications.filter.booking" },
  { key: "booking_cancelled", i18nKey: "notifications.filter.cancellation" },
  { key: "schedule_change", i18nKey: "notifications.filter.schedule" },
  { key: "journey_reminder", i18nKey: "notifications.filter.reminder" },
  { key: "promotional", i18nKey: "notifications.filter.promo" },
];

interface TypeConfig {
  Icon: React.ElementType;
  colorClass: string;
  bgClass: string;
  badgeClass: string;
}

const TYPE_CONFIG: Record<NotificationType, TypeConfig> = {
  booking_confirmed: {
    Icon: CheckCircle2,
    colorClass: "text-secondary",
    bgClass: "bg-secondary/15",
    badgeClass: "border-secondary/40 text-secondary",
  },
  booking_cancelled: {
    Icon: XCircle,
    colorClass: "text-destructive",
    bgClass: "bg-destructive/10",
    badgeClass: "border-destructive/40 text-destructive",
  },
  schedule_change: {
    Icon: Clock,
    colorClass: "text-accent",
    bgClass: "bg-accent/15",
    badgeClass: "border-accent/40 text-accent",
  },
  journey_reminder: {
    Icon: AlarmClock,
    colorClass: "text-primary",
    bgClass: "bg-primary/10",
    badgeClass: "border-primary/40 text-primary",
  },
  promotional: {
    Icon: Tag,
    colorClass: "text-chart-4",
    bgClass: "bg-chart-4/10",
    badgeClass: "border-chart-4/40 text-chart-4",
  },
};

const PREF_KEYS = [
  {
    key: "bookingUpdates" as const,
    i18nKey: "notifications.preferences.bookingUpdates",
  },
  {
    key: "scheduleChanges" as const,
    i18nKey: "notifications.preferences.scheduleChanges",
  },
  { key: "reminders" as const, i18nKey: "notifications.preferences.reminders" },
  {
    key: "promotions" as const,
    i18nKey: "notifications.preferences.promotions",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function useRelativeTime() {
  const { t } = useTranslation();
  return useCallback(
    (ts: number): string => {
      const m = Math.floor((Date.now() - ts) / 60000);
      if (m < 1) return t("notifications.justNow");
      if (m < 60) return t("notifications.minutesAgo", { count: m });
      const h = Math.floor(m / 60);
      if (h < 24) return t("notifications.hoursAgo", { count: h });
      return t("notifications.daysAgo", { count: Math.floor(h / 24) });
    },
    [t],
  );
}

// ─── Notification Card ────────────────────────────────────────────────────────

interface CardProps {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: number;
  isRead: boolean;
  index: number;
}

function NotificationCard({
  id,
  type,
  title,
  message,
  timestamp,
  isRead,
  index,
}: CardProps) {
  const { t } = useTranslation();
  const { markAsRead, removeNotification } = useNotificationStore();
  const formatTime = useRelativeTime();
  const cfg = TYPE_CONFIG[type];
  const { Icon } = cfg;
  const pos = index + 1;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -16, transition: { duration: 0.18 } }}
      transition={{ duration: 0.22, delay: Math.min(index * 0.04, 0.3) }}
      data-ocid={`notifications.item.${pos}`}
      onClick={() => {
        if (!isRead) markAsRead(id);
      }}
      className={`
        group relative flex items-start gap-3 p-4 rounded-xl border cursor-pointer
        transition-all duration-200 hover:shadow-md
        ${
          isRead
            ? "bg-card border-border"
            : "bg-card border-primary/25 shadow-sm hover:border-primary/45"
        }
      `}
    >
      {/* Unread indicator */}
      {!isRead && (
        <span
          className="absolute top-3.5 right-10 w-2 h-2 rounded-full bg-primary"
          aria-label={t("notifications.unread")}
        />
      )}

      {/* Dismiss button */}
      <button
        type="button"
        className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-md hover:bg-muted"
        onClick={(e) => {
          e.stopPropagation();
          removeNotification(id);
        }}
        aria-label={t("common.close")}
        data-ocid={`notifications.remove_button.${pos}`}
      >
        <X className="w-3.5 h-3.5 text-muted-foreground" />
      </button>

      {/* Icon */}
      <div
        className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${cfg.bgClass}`}
      >
        <Icon className={`w-4.5 h-4.5 ${cfg.colorClass}`} aria-hidden />
      </div>

      {/* Body */}
      <div className="flex-1 min-w-0 pr-6">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <Badge
            variant="outline"
            className={`text-[11px] font-medium shrink-0 ${cfg.badgeClass}`}
            data-ocid={`notifications.type_badge.${pos}`}
          >
            {t(`notifications.types.${type}`)}
          </Badge>
          <span className="text-[11px] text-muted-foreground">
            {formatTime(timestamp)}
          </span>
        </div>
        <p
          className={`text-sm font-semibold leading-snug truncate ${isRead ? "text-muted-foreground" : "text-foreground"}`}
        >
          {title}
        </p>
        <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2 break-words">
          {message}
        </p>
      </div>
    </motion.div>
  );
}

// ─── Preferences Panel ────────────────────────────────────────────────────────

function PreferencesPanel({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation();
  const { preferences, setNotificationPref } = useUserStore();
  const prefs = preferences.notificationPrefs;
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <Card
      className="border-primary/20"
      data-ocid="notifications.preferences.panel"
    >
      <CardHeader className="pb-2 flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Settings2 className="w-4 h-4 text-muted-foreground" aria-hidden />
          <CardTitle className="text-sm">
            {t("notifications.preferences.title")}
          </CardTitle>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 -mr-1"
          onClick={onClose}
          aria-label={t("common.close")}
          data-ocid="notifications.preferences.close_button"
        >
          <X className="w-4 h-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-3 pt-0">
        <Separator />
        {PREF_KEYS.map(({ key, i18nKey }) => (
          <div key={key} className="flex items-center justify-between gap-2">
            <Label
              htmlFor={`pref-${key}`}
              className="text-sm cursor-pointer flex-1"
            >
              {t(i18nKey)}
            </Label>
            <Switch
              id={`pref-${key}`}
              checked={prefs[key]}
              onCheckedChange={(v) => setNotificationPref(key, v)}
              data-ocid={`notifications.pref_${key}.switch`}
              aria-label={t(i18nKey)}
            />
          </div>
        ))}
        <Separator />
        <div className="flex items-start gap-2 rounded-lg bg-muted/50 p-2.5">
          <Info
            className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5"
            aria-hidden
          />
          <p className="text-xs text-muted-foreground leading-relaxed">
            {t("notifications.preferences.deliveryNote")}
          </p>
        </div>
        <Button
          size="sm"
          className="w-full"
          onClick={handleSave}
          data-ocid="notifications.preferences.save_button"
        >
          {saved ? t("notifications.preferences.saved") : t("common.save")}
        </Button>
      </CardContent>
    </Card>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function NotificationsPage() {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
  const [showPrefs, setShowPrefs] = useState(false);

  const { notifications, unreadCount, markAllAsRead, clearRead } =
    useNotificationStore();

  const filtered =
    activeFilter === "all"
      ? notifications
      : notifications.filter((n) => n.type === activeFilter);

  const hasUnread = unreadCount > 0;
  const hasRead = notifications.some((n) => n.read);

  return (
    <div
      className="max-w-screen-lg mx-auto px-4 py-6 space-y-6"
      data-ocid="notifications.page"
    >
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between gap-4 flex-wrap"
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-primary/10 shrink-0">
            <Bell className="h-5 w-5 text-primary" aria-hidden />
          </div>
          <div>
            <h1 className="text-xl font-display font-bold text-foreground">
              {t("notifications.title")}
            </h1>
            {hasUnread && (
              <p className="text-xs text-muted-foreground">
                {t("header.unreadNotifications", { count: unreadCount })}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowPrefs((v) => !v)}
            data-ocid="notifications.preferences.open_modal_button"
            className="gap-1.5"
          >
            <Settings2 className="w-4 h-4" aria-hidden />
            {t("notifications.preferences.title")}
          </Button>
          {hasUnread && (
            <Button
              variant="outline"
              size="sm"
              onClick={markAllAsRead}
              data-ocid="notifications.mark_all_read_button"
              className="gap-1.5"
            >
              <CheckCheck className="w-4 h-4" aria-hidden />
              {t("notifications.markAllRead")}
            </Button>
          )}
          {hasRead && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearRead}
              data-ocid="notifications.clear_read_button"
              className="gap-1.5 text-destructive hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" aria-hidden />
              {t("notifications.clearRead")}
            </Button>
          )}
        </div>
      </motion.div>

      {/* Main two-column layout */}
      <div className="grid lg:grid-cols-3 gap-6 items-start">
        {/* Left: Filters + List */}
        <div className="lg:col-span-2 space-y-4">
          {/* Filter tabs */}
          <Tabs
            value={activeFilter}
            onValueChange={(v) => setActiveFilter(v as FilterTab)}
            data-ocid="notifications.filter.tab"
          >
            <TabsList className="flex flex-wrap h-auto gap-1 bg-muted/50 p-1 w-full">
              {FILTER_TABS.map((tab) => (
                <TabsTrigger
                  key={tab.key}
                  value={tab.key}
                  className="text-xs flex-1 min-w-fit"
                  data-ocid={`notifications.filter.${tab.key}`}
                >
                  {t(tab.i18nKey)}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {/* Notification list */}
          <div className="space-y-2.5" data-ocid="notifications.list">
            <AnimatePresence mode="popLayout">
              {filtered.length > 0 ? (
                filtered.map((n, idx) => (
                  <NotificationCard
                    key={n.id}
                    id={n.id}
                    type={n.type}
                    title={n.title}
                    message={n.message}
                    timestamp={n.timestamp}
                    isRead={n.read}
                    index={idx}
                  />
                ))
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col items-center justify-center py-20 text-center gap-4"
                  data-ocid="notifications.empty_state"
                >
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                    <BellOff
                      className="w-7 h-7 text-muted-foreground"
                      aria-hidden
                    />
                  </div>
                  <div>
                    <p className="text-base font-semibold text-foreground">
                      {t("notifications.empty")}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1 max-w-xs">
                      {t("notifications.emptyDesc")}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Preferences or collapsed toggle hint */}
        <div className="space-y-4">
          <AnimatePresence mode="wait">
            {showPrefs ? (
              <motion.div
                key="prefs"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <PreferencesPanel onClose={() => setShowPrefs(false)} />
              </motion.div>
            ) : (
              <motion.div
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <button
                  type="button"
                  onClick={() => setShowPrefs(true)}
                  data-ocid="notifications.preferences.hint_button"
                  className="w-full flex items-center gap-3 p-4 rounded-xl border border-dashed border-border bg-muted/20 hover:bg-muted/40 transition-colors text-left"
                >
                  <Settings2
                    className="w-5 h-5 text-muted-foreground shrink-0"
                    aria-hidden
                  />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {t("notifications.preferences.title")}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {t("notifications.preferences.hint")}
                    </p>
                  </div>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
