import { Badge } from "@/components/ui/badge";
import { Link } from "@tanstack/react-router";
import { Bell } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNotificationStore } from "../stores/useNotificationStore";

export function NotificationBell() {
  const { t } = useTranslation();
  const { unreadCount } = useNotificationStore();

  return (
    <Link
      to="/notifications"
      className="relative inline-flex items-center justify-center h-9 w-9 rounded-md hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={
        unreadCount > 0
          ? t("header.unreadNotifications", { count: unreadCount })
          : t("header.notifications")
      }
      data-ocid="notification.bell_link"
    >
      <Bell className="h-4 w-4 text-foreground" />
      {unreadCount > 0 && (
        <Badge
          className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 flex items-center justify-center bg-accent text-accent-foreground text-[10px] font-bold leading-none border-0"
          data-ocid="notification.unread_badge"
        >
          {unreadCount > 99 ? "99+" : unreadCount}
        </Badge>
      )}
    </Link>
  );
}
