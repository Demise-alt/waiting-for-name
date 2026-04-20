import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface SavedRoute {
    id: SavedRouteId;
    destination: string;
    userId: UserId;
    name: string;
    createdAt: Timestamp;
    waypoints: Array<Waypoint>;
    startLocation: string;
}
export type RouteId = bigint;
export interface NotifPrefs {
    journeyReminder: boolean;
    bookingConfirm: boolean;
    promo: boolean;
    cancellation: boolean;
    scheduleChange: boolean;
}
export interface Waypoint {
    lat: number;
    lng: number;
    name: string;
}
export type JourneyId = bigint;
export interface BusRoute {
    id: RouteId;
    totalRatings: bigint;
    destination: string;
    name: string;
    origin: string;
    description: string;
    averageRating: number;
}
export type UserId = Principal;
export interface UserPrefs {
    theme: Theme;
    notifPrefs: NotifPrefs;
    userId: UserId;
    language: Language;
}
export interface Journey {
    id: JourneyId;
    status: JourneyStatus;
    completedAt?: Timestamp;
    userId: UserId;
    routeId: RouteId;
    scheduledAt: Timestamp;
}
export type NotificationId = bigint;
export interface Notification {
    id: NotificationId;
    notifType: NotificationType;
    userId: UserId;
    locale: Language;
    deliveryStatus: DeliveryStatus;
    isRead: boolean;
    message: string;
    timestamp: Timestamp;
}
export type SavedRouteId = bigint;
export type ReviewId = bigint;
export interface Review {
    id: ReviewId;
    reportCount: bigint;
    userId: UserId;
    createdAt: Timestamp;
    text: string;
    journeyId: JourneyId;
    updatedAt: Timestamp;
    routeId: RouteId;
    isHidden: boolean;
    rating: bigint;
}
export enum DeliveryStatus {
    pending = "pending",
    delivered = "delivered",
    failed = "failed"
}
export enum JourneyStatus {
    pending = "pending",
    completed = "completed",
    ongoing = "ongoing"
}
export enum Language {
    EN = "EN",
    ES = "ES",
    FR = "FR"
}
export enum NotificationType {
    BookingConfirm = "BookingConfirm",
    Promo = "Promo",
    ScheduleChange = "ScheduleChange",
    JourneyReminder = "JourneyReminder",
    Cancellation = "Cancellation"
}
export enum Theme {
    dark = "dark",
    light = "light"
}
export interface backendInterface {
    clearReadNotifications(): Promise<void>;
    createJourney(routeId: RouteId, scheduledAt: Timestamp): Promise<JourneyId>;
    deleteSavedRoute(routeId: SavedRouteId): Promise<boolean>;
    editReview(reviewId: ReviewId, newRating: bigint, newText: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    filterNotificationsByType(notifType: NotificationType): Promise<Array<Notification>>;
    getBusRoute(routeId: RouteId): Promise<BusRoute | null>;
    getJourneyById(journeyId: JourneyId): Promise<Journey | null>;
    getMyJourneys(): Promise<Array<Journey>>;
    getMyNotifications(): Promise<Array<Notification>>;
    getMyPrefs(): Promise<UserPrefs | null>;
    getMySavedRoutes(): Promise<Array<SavedRoute>>;
    getReviewsByRoute(routeId: RouteId): Promise<Array<Review>>;
    getSavedRouteById(routeId: SavedRouteId): Promise<SavedRoute | null>;
    listBusRoutes(): Promise<Array<BusRoute>>;
    logNotification(userId: UserId, notifType: NotificationType, message: string, locale: Language): Promise<NotificationId>;
    markJourneyComplete(journeyId: JourneyId): Promise<boolean>;
    markNotificationRead(notifId: NotificationId): Promise<boolean>;
    reportReview(reviewId: ReviewId): Promise<boolean>;
    savePrefs(prefs: UserPrefs): Promise<void>;
    saveRoute(name: string, startLocation: string, destination: string, waypoints: Array<Waypoint>): Promise<{
        __kind__: "ok";
        ok: SavedRouteId;
    } | {
        __kind__: "err";
        err: string;
    }>;
    submitReview(routeId: RouteId, journeyId: JourneyId, rating: bigint, text: string): Promise<{
        __kind__: "ok";
        ok: ReviewId;
    } | {
        __kind__: "err";
        err: string;
    }>;
}
