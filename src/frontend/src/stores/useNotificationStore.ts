import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AppNotification, NotificationType } from "../types/backend";

interface NotificationStore {
  notifications: AppNotification[];
  unreadCount: number;
  addNotification: (
    notification: Omit<AppNotification, "id" | "timestamp" | "read">,
  ) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
  clearRead: () => void;
  removeNotification: (id: string) => void;
}

function generateId(): string {
  return `notif_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

const SAMPLE_NOTIFICATIONS: AppNotification[] = [
  {
    id: "notif_1",
    type: "booking_confirmed" as NotificationType,
    title: "Booking Confirmed: Route 42",
    message:
      "Your booking for Route 42 - Express departing at 11:42 AM has been confirmed.",
    timestamp: Date.now() - 1000 * 60 * 5,
    read: false,
    channel: "in_app",
    metadata: { route: "42", departure: "11:42 AM" },
  },
  {
    id: "notif_2",
    type: "schedule_change" as NotificationType,
    title: "Route Change: Line 15 Delay",
    message:
      "Line 15 is experiencing a 10-minute delay due to traffic congestion.",
    timestamp: Date.now() - 1000 * 60 * 30,
    read: false,
    channel: "in_app",
    metadata: { route: "15", delay: "10 minutes" },
  },
  {
    id: "notif_3",
    type: "journey_reminder" as NotificationType,
    title: "Reminder: Bus departing in 30 mins",
    message:
      "Your bus on Route 10 - Local departs from Central Station in 30 minutes.",
    timestamp: Date.now() - 1000 * 60 * 60 * 2,
    read: true,
    channel: "in_app",
    metadata: { route: "10", station: "Central Station" },
  },
  {
    id: "notif_4",
    type: "promotional" as NotificationType,
    title: "Special Offer: 20% off weekend passes!",
    message:
      "Get 20% off all weekend transit passes this month. Offer valid until end of month.",
    timestamp: Date.now() - 1000 * 60 * 60 * 24,
    read: true,
    channel: "in_app",
    metadata: { discount: "20%" },
  },
];

export const useNotificationStore = create<NotificationStore>()(
  persist(
    (set, get) => ({
      notifications: SAMPLE_NOTIFICATIONS,
      unreadCount: SAMPLE_NOTIFICATIONS.filter((n) => !n.read).length,

      addNotification: (notification) => {
        const newNotif: AppNotification = {
          ...notification,
          id: generateId(),
          timestamp: Date.now(),
          read: false,
        };
        set((state) => ({
          notifications: [newNotif, ...state.notifications],
          unreadCount: state.unreadCount + 1,
        }));
      },

      markAsRead: (id) => {
        set((state) => {
          const updated = state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n,
          );
          return {
            notifications: updated,
            unreadCount: updated.filter((n) => !n.read).length,
          };
        });
      },

      markAllAsRead: () => {
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
          unreadCount: 0,
        }));
      },

      clearAll: () => {
        set({ notifications: [], unreadCount: 0 });
      },

      clearRead: () => {
        set((state) => {
          const unread = state.notifications.filter((n) => !n.read);
          return { notifications: unread, unreadCount: unread.length };
        });
      },

      removeNotification: (id) => {
        const { notifications } = get();
        const updated = notifications.filter((n) => n.id !== id);
        set({
          notifications: updated,
          unreadCount: updated.filter((n) => !n.read).length,
        });
      },
    }),
    {
      name: "transitflow_notifications",
    },
  ),
);
