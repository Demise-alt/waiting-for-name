import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { UserPreferences } from "../types/backend";

interface UserStore {
  preferences: UserPreferences;
  isAuthenticated: boolean;
  principalId: string | null;
  setLanguage: (language: string) => void;
  setTheme: (theme: UserPreferences["theme"]) => void;
  setNotificationPref: (
    key: keyof UserPreferences["notificationPrefs"],
    value: boolean | UserPreferences["notificationPrefs"]["channels"],
  ) => void;
  setAuthenticated: (authenticated: boolean, principalId?: string) => void;
}

const DEFAULT_PREFS: UserPreferences = {
  language: localStorage.getItem("transitflow_language") ?? "en",
  theme: "system",
  notificationPrefs: {
    bookingUpdates: true,
    scheduleChanges: true,
    reminders: true,
    promotions: false,
    channels: {
      in_app: true,
      email: false,
      push: false,
    },
  },
};

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      preferences: DEFAULT_PREFS,
      isAuthenticated: false,
      principalId: null,

      setLanguage: (language) => {
        localStorage.setItem("transitflow_language", language);
        set((state) => ({
          preferences: { ...state.preferences, language },
        }));
      },

      setTheme: (theme) => {
        set((state) => ({
          preferences: { ...state.preferences, theme },
        }));
      },

      setNotificationPref: (key, value) => {
        set((state) => ({
          preferences: {
            ...state.preferences,
            notificationPrefs: {
              ...state.preferences.notificationPrefs,
              [key]: value,
            },
          },
        }));
      },

      setAuthenticated: (authenticated, principalId) => {
        set({
          isAuthenticated: authenticated,
          principalId: principalId ?? null,
        });
      },
    }),
    {
      name: "transitflow_user_prefs",
      partialize: (state) => ({ preferences: state.preferences }),
    },
  ),
);
