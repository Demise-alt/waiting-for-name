import type { backendInterface } from "../backend";
import {
  DeliveryStatus,
  JourneyStatus,
  Language,
  NotificationType,
  Theme,
} from "../backend";
import { Principal } from "@icp-sdk/core/principal";

const mockPrincipal = Principal.anonymous();
const now = BigInt(Date.now()) * BigInt(1_000_000);

export const mockBackend: backendInterface = {
  clearReadNotifications: async () => undefined,

  createJourney: async () => BigInt(1),

  deleteSavedRoute: async () => true,

  editReview: async () => ({ __kind__: "ok", ok: null }),

  filterNotificationsByType: async () => [
    {
      id: BigInt(1),
      notifType: NotificationType.BookingConfirm,
      userId: mockPrincipal,
      locale: Language.EN,
      deliveryStatus: DeliveryStatus.delivered,
      isRead: false,
      message: "Your booking for Route 42 has been confirmed.",
      timestamp: now,
    },
  ],

  getBusRoute: async () => ({
    id: BigInt(1),
    totalRatings: BigInt(128),
    destination: "Downtown Terminal",
    name: "Route 42",
    origin: "North Station",
    description: "Express service from North Station to Downtown Terminal via Central Park.",
    averageRating: 4.3,
  }),

  getJourneyById: async () => ({
    id: BigInt(1),
    status: JourneyStatus.completed,
    completedAt: now,
    userId: mockPrincipal,
    routeId: BigInt(1),
    scheduledAt: now,
  }),

  getMyJourneys: async () => [
    {
      id: BigInt(1),
      status: JourneyStatus.completed,
      completedAt: now,
      userId: mockPrincipal,
      routeId: BigInt(1),
      scheduledAt: now,
    },
    {
      id: BigInt(2),
      status: JourneyStatus.ongoing,
      userId: mockPrincipal,
      routeId: BigInt(2),
      scheduledAt: now,
    },
    {
      id: BigInt(3),
      status: JourneyStatus.pending,
      userId: mockPrincipal,
      routeId: BigInt(3),
      scheduledAt: now + BigInt(3600_000_000_000),
    },
  ],

  getMyNotifications: async () => [
    {
      id: BigInt(1),
      notifType: NotificationType.BookingConfirm,
      userId: mockPrincipal,
      locale: Language.EN,
      deliveryStatus: DeliveryStatus.delivered,
      isRead: false,
      message: "Your booking for Route 42 has been confirmed.",
      timestamp: now,
    },
    {
      id: BigInt(2),
      notifType: NotificationType.JourneyReminder,
      userId: mockPrincipal,
      locale: Language.EN,
      deliveryStatus: DeliveryStatus.delivered,
      isRead: false,
      message: "Reminder: Your journey on Route 7 departs in 30 minutes.",
      timestamp: now - BigInt(1800_000_000_000),
    },
    {
      id: BigInt(3),
      notifType: NotificationType.ScheduleChange,
      userId: mockPrincipal,
      locale: Language.EN,
      deliveryStatus: DeliveryStatus.delivered,
      isRead: true,
      message: "Schedule change: Route 15 now departs at 09:15 instead of 09:00.",
      timestamp: now - BigInt(7200_000_000_000),
    },
    {
      id: BigInt(4),
      notifType: NotificationType.Promo,
      userId: mockPrincipal,
      locale: Language.EN,
      deliveryStatus: DeliveryStatus.pending,
      isRead: false,
      message: "Special offer: Get 20% off your next 5 journeys this weekend!",
      timestamp: now - BigInt(86400_000_000_000),
    },
    {
      id: BigInt(5),
      notifType: NotificationType.Cancellation,
      userId: mockPrincipal,
      locale: Language.EN,
      deliveryStatus: DeliveryStatus.failed,
      isRead: true,
      message: "Route 99 has been cancelled for today due to maintenance.",
      timestamp: now - BigInt(172800_000_000_000),
    },
  ],

  getMyPrefs: async () => ({
    theme: Theme.light,
    notifPrefs: {
      journeyReminder: true,
      bookingConfirm: true,
      promo: false,
      cancellation: true,
      scheduleChange: true,
    },
    userId: mockPrincipal,
    language: Language.EN,
  }),

  getMySavedRoutes: async () => [
    {
      id: BigInt(1),
      destination: "Downtown Terminal",
      userId: mockPrincipal,
      name: "Morning Commute",
      createdAt: now - BigInt(604800_000_000_000),
      waypoints: [
        { lat: 40.7589, lng: -73.9851, name: "Times Square" },
        { lat: 40.7488, lng: -73.9856, name: "Penn Station" },
      ],
      startLocation: "North Station",
    },
    {
      id: BigInt(2),
      destination: "Airport Terminal B",
      userId: mockPrincipal,
      name: "Weekend Trip",
      createdAt: now - BigInt(1209600_000_000_000),
      waypoints: [],
      startLocation: "City Center",
    },
  ],

  getReviewsByRoute: async () => [
    {
      id: BigInt(1),
      reportCount: BigInt(0),
      userId: mockPrincipal,
      createdAt: now - BigInt(86400_000_000_000),
      text: "Great service, punctual and comfortable ride throughout the journey.",
      journeyId: BigInt(1),
      updatedAt: now - BigInt(86400_000_000_000),
      routeId: BigInt(1),
      isHidden: false,
      rating: BigInt(5),
    },
    {
      id: BigInt(2),
      reportCount: BigInt(1),
      userId: mockPrincipal,
      createdAt: now - BigInt(172800_000_000_000),
      text: "The bus was slightly delayed but the driver was very helpful.",
      journeyId: BigInt(2),
      updatedAt: now - BigInt(172800_000_000_000),
      routeId: BigInt(1),
      isHidden: false,
      rating: BigInt(4),
    },
  ],

  getSavedRouteById: async () => ({
    id: BigInt(1),
    destination: "Downtown Terminal",
    userId: mockPrincipal,
    name: "Morning Commute",
    createdAt: now - BigInt(604800_000_000_000),
    waypoints: [
      { lat: 40.7589, lng: -73.9851, name: "Times Square" },
    ],
    startLocation: "North Station",
  }),

  listBusRoutes: async () => [
    {
      id: BigInt(1),
      totalRatings: BigInt(128),
      destination: "Downtown Terminal",
      name: "Route 42",
      origin: "North Station",
      description: "Express service from North Station to Downtown Terminal via Central Park.",
      averageRating: 4.3,
    },
    {
      id: BigInt(2),
      totalRatings: BigInt(76),
      destination: "Airport Terminal B",
      name: "Route 7",
      origin: "City Center",
      description: "Direct airport shuttle connecting City Center to all airport terminals.",
      averageRating: 4.7,
    },
    {
      id: BigInt(3),
      totalRatings: BigInt(203),
      destination: "East Side Market",
      name: "Route 15",
      origin: "West End Station",
      description: "Crosstown route covering major shopping and residential districts.",
      averageRating: 3.8,
    },
  ],

  logNotification: async () => BigInt(6),

  markJourneyComplete: async () => true,

  markNotificationRead: async () => true,

  reportReview: async () => true,

  savePrefs: async () => undefined,

  saveRoute: async () => ({ __kind__: "ok", ok: BigInt(3) }),

  submitReview: async () => ({ __kind__: "ok", ok: BigInt(3) }),
};
