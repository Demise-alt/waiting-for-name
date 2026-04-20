import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Link, useParams } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowLeft,
  Bus,
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  Clock,
  MapPin,
  Send,
  Star,
  Ticket,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useBackend } from "../hooks/useBackend";
import type { Journey, RouteReview } from "../types/backend";

// ─── Mock data (used until backend is bound) ──────────────────────────────────
const MOCK_JOURNEYS: Record<string, Journey & { completedAt?: number }> = {
  "1": {
    id: "1",
    routeId: "42",
    routeName: "Route 42 – Express",
    from: "Downtown Station",
    to: "University Campus",
    departureTime: Date.now() - 1000 * 60 * 60 * 3,
    arrivalTime: Date.now() - 1000 * 60 * 60 * 2,
    status: "completed",
    fare: 2.5,
    ticketNumber: "TF-2026-001",
    hasReview: false,
    completedAt: Date.now() - 1000 * 60 * 60 * 2,
  },
  "2": {
    id: "2",
    routeId: "10",
    routeName: "Route 10 – Local",
    from: "Central Park",
    to: "Airport Terminal",
    departureTime: Date.now() - 1000 * 60 * 30,
    arrivalTime: Date.now() + 1000 * 60 * 15,
    status: "in_progress",
    fare: 3.7,
    ticketNumber: "TF-2026-002",
    hasReview: false,
  },
  "3": {
    id: "3",
    routeId: "7",
    routeName: "Route 7 – Direct",
    from: "West End Terminal",
    to: "Business District",
    departureTime: Date.now() + 1000 * 60 * 60 * 22,
    arrivalTime: Date.now() + 1000 * 60 * 60 * 23,
    status: "upcoming",
    fare: 2.0,
    ticketNumber: "TF-2026-003",
    hasReview: false,
  },
};

const STATUS_STYLE: Record<string, string> = {
  completed: "bg-secondary/20 text-secondary-foreground border-secondary/30",
  upcoming: "bg-primary/15 text-primary border-primary/30",
  in_progress: "bg-accent/20 text-accent-foreground border-accent/30",
  cancelled: "bg-destructive/20 text-destructive border-destructive/30",
  pending: "bg-muted text-muted-foreground border-border",
  ongoing: "bg-accent/20 text-accent-foreground border-accent/30",
};

// ─── Star picker ──────────────────────────────────────────────────────────────
function StarPicker({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const [hovered, setHovered] = useState(0);
  return (
    <div
      className="flex items-center gap-1"
      data-ocid="journey_detail.star_picker"
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className="cursor-pointer transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
          onClick={() => onChange(star)}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          aria-label={`${star} star`}
          data-ocid={`journey_detail.star.${star}`}
        >
          <Star
            className={`h-6 w-6 transition-colors duration-150 ${
              (hovered || value) >= star
                ? "fill-accent text-accent"
                : "text-muted-foreground/40"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function JourneyDetailPage() {
  const { t } = useTranslation();
  const { id } = useParams({ from: "/journeys/$id" });
  const { actor } = useBackend();

  const [isCompleting, setIsCompleting] = useState(false);
  const [completeError, setCompleteError] = useState<string | null>(null);

  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">(
    "idle",
  );
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [journey, setJourney] = useState<
    (Journey & { completedAt?: number }) | null
  >(() => MOCK_JOURNEYS[id] ?? null);

  if (!journey) {
    return (
      <div
        className="max-w-screen-md mx-auto px-4 py-16 text-center space-y-4"
        data-ocid="journey_detail.not_found"
      >
        <AlertCircle className="h-10 w-10 text-muted-foreground mx-auto" />
        <p className="text-foreground font-semibold">
          {t("journeys.details.notFound")}
        </p>
        <p className="text-sm text-muted-foreground">
          {t("journeys.details.notFoundDesc")}
        </p>
        <Link to="/journeys">
          <Button
            variant="outline"
            className="mt-2"
            data-ocid="journey_detail.back_button"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t("common.back")}
          </Button>
        </Link>
      </div>
    );
  }

  const isCompleted = journey.status === "completed";
  const canReview = isCompleted && !journey.hasReview;
  const textValid = reviewText.trim().length >= 20;

  async function handleMarkComplete() {
    setIsCompleting(true);
    setCompleteError(null);
    try {
      if (actor && "markJourneyComplete" in actor) {
        await (
          actor as unknown as {
            markJourneyComplete: (id: string) => Promise<void>;
          }
        ).markJourneyComplete(journey!.id);
      }
      // Optimistic update
      setJourney((prev) =>
        prev ? { ...prev, status: "completed", completedAt: Date.now() } : prev,
      );
    } catch {
      setCompleteError(t("common.error"));
    } finally {
      setIsCompleting(false);
    }
  }

  async function handleSubmitReview() {
    if (!textValid || rating === 0) return;
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      if (actor && "submitReview" in actor) {
        const reviewPayload: Partial<RouteReview> = {
          routeId: journey!.routeId,
          journeyId: journey!.id,
          rating,
          content: reviewText,
        };
        await (
          actor as unknown as {
            submitReview: (r: Partial<RouteReview>) => Promise<void>;
          }
        ).submitReview(reviewPayload);
      }
      setSubmitState("success");
      setJourney((prev) => (prev ? { ...prev, hasReview: true } : prev));
    } catch {
      setSubmitState("error");
      setSubmitError(t("common.error"));
    } finally {
      setIsSubmitting(false);
    }
  }

  const statusKey =
    journey.status === "in_progress"
      ? "journeys.inProgress"
      : `journeys.${journey.status}`;

  return (
    <div
      className="max-w-screen-md mx-auto px-4 py-6 space-y-6"
      data-ocid="journey_detail.page"
    >
      {/* Back + Title */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Link
          to="/journeys"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 mb-4"
          data-ocid="journey_detail.back_link"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("common.back")}
        </Link>
        <h1 className="text-xl font-display font-bold text-foreground">
          {t("journeys.details.title")}
        </h1>
      </motion.div>

      {/* Journey card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
      >
        <Card
          className="card-elevated overflow-hidden"
          data-ocid="journey_detail.card"
        >
          {/* Header band */}
          <div className="bg-primary/8 px-5 py-4 border-b border-border">
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-10 w-10 rounded-xl bg-primary/15 flex items-center justify-center flex-shrink-0">
                  <Bus className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-foreground truncate">
                    {journey.routeName}
                  </p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <Ticket className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                    <span className="text-xs text-muted-foreground font-mono truncate">
                      {journey.ticketNumber}
                    </span>
                  </div>
                </div>
              </div>
              <Badge
                className={`shrink-0 border font-medium ${STATUS_STYLE[journey.status] ?? STATUS_STYLE.pending}`}
                data-ocid="journey_detail.status_badge"
              >
                {t(statusKey)}
              </Badge>
            </div>
          </div>

          <CardContent className="p-5 space-y-5">
            {/* Route visual */}
            <div className="flex items-stretch gap-3">
              <div className="flex flex-col items-center gap-1 pt-1">
                <div className="h-2.5 w-2.5 rounded-full border-2 border-muted-foreground" />
                <div className="flex-1 w-px border-l-2 border-dashed border-muted-foreground/30 min-h-[36px]" />
                <div className="h-2.5 w-2.5 rounded-full bg-primary border-2 border-primary" />
              </div>
              <div className="flex flex-col justify-between gap-4 min-w-0 flex-1">
                <div>
                  <p className="text-xs text-muted-foreground">
                    {t("journeys.details.from")}
                  </p>
                  <p className="text-sm font-medium text-foreground flex items-center gap-1.5 mt-0.5">
                    <MapPin className="h-3.5 w-3.5 flex-shrink-0 text-muted-foreground" />
                    <span className="truncate">{journey.from}</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">
                    {t("journeys.details.to")}
                  </p>
                  <p className="text-sm font-medium text-foreground flex items-center gap-1.5 mt-0.5">
                    <MapPin className="h-3.5 w-3.5 flex-shrink-0 text-primary" />
                    <span className="truncate">{journey.to}</span>
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Info grid */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <CalendarClock className="h-3.5 w-3.5" />
                  {t("journeys.details.scheduledDate")}
                </p>
                <p className="text-sm font-semibold text-foreground">
                  {new Date(journey.departureTime).toLocaleString()}
                </p>
              </div>

              {isCompleted && journey.completedAt && (
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <CalendarCheck className="h-3.5 w-3.5" />
                    {t("journeys.details.completedDate")}
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    {new Date(journey.completedAt).toLocaleString()}
                  </p>
                </div>
              )}

              <div className="space-y-1">
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {t("journeys.details.duration")}
                </p>
                <p className="text-sm font-semibold text-foreground">
                  {Math.round(
                    Math.abs(journey.arrivalTime - journey.departureTime) /
                      60000,
                  )}{" "}
                  {t("common.minutes")}
                </p>
              </div>
            </div>

            {/* Mark Complete button */}
            {!isCompleted && (
              <div
                className="pt-1 space-y-2"
                data-ocid="journey_detail.mark_complete_section"
              >
                <Button
                  className="w-full gap-2"
                  onClick={handleMarkComplete}
                  disabled={isCompleting}
                  data-ocid="journey_detail.mark_complete_button"
                >
                  {isCompleting ? (
                    <Skeleton className="h-4 w-4 rounded-full" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4" />
                  )}
                  {isCompleting
                    ? t("common.loading")
                    : t("journeys.details.markComplete")}
                </Button>
                {completeError && (
                  <p
                    className="text-xs text-destructive text-center"
                    data-ocid="journey_detail.complete_error_state"
                  >
                    {completeError}
                  </p>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Rate & Review section — only after completion */}
      {isCompleted && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
          data-ocid="journey_detail.review_section"
        >
          <Card
            className="card-elevated"
            data-ocid="journey_detail.review_card"
          >
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-display font-semibold flex items-center gap-2">
                <Star className="h-5 w-5 text-accent" />
                {journey.hasReview
                  ? t("journeys.details.yourReviewTitle")
                  : t("journeys.details.leaveReview")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {journey.hasReview && submitState !== "success" ? (
                <div
                  className="flex items-center gap-2 text-sm text-secondary"
                  data-ocid="journey_detail.review_submitted_state"
                >
                  <CheckCircle2 className="h-4 w-4 fill-secondary/20 text-secondary" />
                  <span>{t("routes.reviews.editWindow")}</span>
                  <Link
                    to="/routes/$id"
                    params={{ id: journey.routeId }}
                    className="underline underline-offset-2 font-medium hover:text-primary transition-colors duration-200"
                    data-ocid="journey_detail.view_route_link"
                  >
                    {t("journeys.details.viewOnRoute")}
                  </Link>
                </div>
              ) : submitState === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8 space-y-3"
                  data-ocid="journey_detail.review_success_state"
                >
                  <div className="h-14 w-14 rounded-full bg-secondary/20 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="h-7 w-7 text-secondary" />
                  </div>
                  <p className="font-semibold text-foreground">
                    {t("routes.reviews.submitSuccess")}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t("routes.reviews.editWindow")}
                  </p>
                  <Link to="/routes/$id" params={{ id: journey.routeId }}>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-2"
                      data-ocid="journey_detail.view_route_button"
                    >
                      {t("journeys.details.viewOnRoute")}
                    </Button>
                  </Link>
                </motion.div>
              ) : canReview ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-muted-foreground">
                      {t("routes.reviews.yourRating")}
                    </p>
                    <StarPicker value={rating} onChange={setRating} />
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <p className="text-xs font-medium text-muted-foreground">
                      {t("routes.reviews.yourReview")}
                    </p>
                    <Textarea
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      placeholder={t("routes.reviews.reviewPlaceholder")}
                      className="min-h-[110px] text-sm resize-none"
                      data-ocid="journey_detail.review_textarea"
                    />
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-muted-foreground">
                        {t("routes.reviews.minChars")}
                      </p>
                      <p
                        className={`text-xs font-mono ${
                          reviewText.trim().length >= 20
                            ? "text-secondary"
                            : "text-muted-foreground"
                        }`}
                      >
                        {reviewText.trim().length}/20
                      </p>
                    </div>
                  </div>

                  {submitState === "error" && (
                    <p
                      className="text-xs text-destructive flex items-center gap-1"
                      data-ocid="journey_detail.review_error_state"
                    >
                      <AlertCircle className="h-3.5 w-3.5" />
                      {submitError}
                    </p>
                  )}

                  <Button
                    className="w-full gap-2"
                    disabled={rating === 0 || !textValid || isSubmitting}
                    onClick={handleSubmitReview}
                    data-ocid="journey_detail.submit_review_button"
                  >
                    {isSubmitting ? (
                      <Skeleton className="h-4 w-4 rounded-full" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    {isSubmitting
                      ? t("common.loading")
                      : t("routes.reviews.submit")}
                  </Button>
                </div>
              ) : null}
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
