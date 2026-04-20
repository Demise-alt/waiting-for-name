export type NotificationType =
  | "booking_confirmed"
  | "booking_cancelled"
  | "schedule_change"
  | "journey_reminder"
  | "promotional";

export type NotificationChannel = "in_app" | "email" | "push";

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: number;
  read: boolean;
  channel: NotificationChannel;
  metadata?: Record<string, string>;
}

export interface NotificationPreferences {
  bookingUpdates: boolean;
  scheduleChanges: boolean;
  reminders: boolean;
  promotions: boolean;
  channels: {
    in_app: boolean;
    email: boolean;
    push: boolean;
  };
}

export interface UserPreferences {
  language: string;
  theme: "light" | "dark" | "system";
  notificationPrefs: NotificationPreferences;
}

export interface SavedRoute {
  id: string;
  name: string;
  from: string;
  to: string;
  routeNumber: string;
  lastUsed: number;
  usageCount: number;
}

export interface Journey {
  id: string;
  routeId: string;
  routeName: string;
  from: string;
  to: string;
  departureTime: number;
  arrivalTime: number;
  status: "upcoming" | "in_progress" | "completed" | "cancelled";
  fare: number;
  ticketNumber: string;
  hasReview: boolean;
}

export interface RouteReview {
  id: string;
  routeId: string;
  journeyId: string;
  userId: string;
  userName: string;
  rating: number;
  content: string;
  timestamp: number;
  edited: boolean;
  helpful: number;
  reported: boolean;
  trustedReviewer: boolean;
}
