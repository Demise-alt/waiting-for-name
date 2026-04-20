import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  Bookmark,
  Bus,
  History,
  LayoutDashboard,
  MapIcon,
  User,
} from "lucide-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useUserStore } from "../stores/useUserStore";
import { LanguageSelector } from "./LanguageSelector";
import { NotificationBell } from "./NotificationBell";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { to: "/", labelKey: "nav.dashboard", icon: LayoutDashboard },
  { to: "/route-planner", labelKey: "nav.planTrip", icon: MapIcon },
  { to: "/saved-routes", labelKey: "nav.savedRoutes", icon: Bookmark },
  { to: "/journeys", labelKey: "nav.journeys", icon: History },
  { to: "/notifications", labelKey: "nav.notifications", icon: Bell },
  { to: "/profile", labelKey: "nav.profile", icon: User },
] as const;

export function Header() {
  const { t } = useTranslation();
  const { loginStatus, login, clear, identity } = useInternetIdentity();
  const { setAuthenticated } = useUserStore();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  useEffect(() => {
    const isAuthed = loginStatus === "success" && !!identity;
    setAuthenticated(isAuthed, identity?.getPrincipal().toText());
  }, [loginStatus, identity, setAuthenticated]);

  return (
    <header
      className="sticky top-0 z-50 bg-card border-b border-border shadow-xs"
      data-ocid="header"
    >
      <div className="flex items-center justify-between h-14 px-4 max-w-screen-2xl mx-auto gap-2">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2 shrink-0 transition-smooth hover:opacity-80"
          data-ocid="header.logo_link"
        >
          <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary text-primary-foreground">
            <Bus className="h-4 w-4" />
          </div>
          <span className="font-display font-bold text-lg hidden sm:block tracking-tight">
            TransitFlow
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-1"
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map(({ to, labelKey, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-smooth",
                currentPath === to
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
              )}
              data-ocid={`nav.${labelKey.replace("nav.", "").toLowerCase()}_link`}
            >
              <Icon className="h-4 w-4" />
              <span className="hidden lg:inline">{t(labelKey)}</span>
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1 shrink-0">
          <NotificationBell />
          <LanguageSelector />
          <ThemeToggle />

          {loginStatus === "logging-in" ? (
            <Button
              variant="ghost"
              size="sm"
              disabled
              data-ocid="header.auth_button"
            >
              {t("header.connecting")}
            </Button>
          ) : loginStatus === "success" ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => clear()}
              className="transition-smooth"
              data-ocid="header.logout_button"
            >
              {t("header.logout")}
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={() => login()}
              className="transition-smooth"
              data-ocid="header.login_button"
            >
              {t("header.login")}
            </Button>
          )}
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden bg-card border-t border-border pb-safe"
        aria-label="Mobile navigation"
        data-ocid="mobile_nav"
      >
        {NAV_ITEMS.slice(0, 5).map(({ to, labelKey, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className={cn(
              "flex flex-1 flex-col items-center justify-center py-2 gap-0.5 text-[10px] font-medium transition-smooth",
              currentPath === to
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
            data-ocid={`mobile_nav.${labelKey.replace("nav.", "")}_link`}
          >
            <Icon className="h-5 w-5" />
            <span className="truncate max-w-[56px]">{t(labelKey)}</span>
          </Link>
        ))}
      </nav>
    </header>
  );
}
