import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
  Award,
  Bus,
  Edit2,
  Flag,
  MapPin,
  Send,
  Star,
  ThumbsUp,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useBackend } from "../hooks/useBackend";
import type { RouteReview } from "../types/backend";

// ─── Types ────────────────────────────────────────────────────────────────────
interface BusRouteData {
  id: string;
  name: string;
  description: string;
  origin: string;
  destination: string;
  averageRating: number;
  totalRatings: number;
}

// ─── Mock data ────────────────────────────────────────────────────────────────
const MOCK_ROUTES: Record<string, BusRouteData> = {
  "42": {
    id: "42",
    name: "Route 42 – Express",
    description:
      "Fast express service connecting the downtown business core to the university district with limited stops.",
    origin: "Downtown Station",
    destination: "University Campus",
    averageRating: 4.4,
    totalRatings: 18,
  },
  "10": {
    id: "10",
    name: "Route 10 – Local",
    description:
      "Comprehensive local service covering Central Park, midtown stops, and the airport terminal with frequent service.",
    origin: "Central Park",
    destination: "Airport Terminal",
    averageRating: 3.9,
    totalRatings: 31,
  },
  "7": {
    id: "7",
    name: "Route 7 – Direct",
    description:
      "Non-stop direct service between the west end business hub and the downtown business district.",
    origin: "West End Terminal",
    destination: "Business District",
    averageRating: 4.7,
    totalRatings: 11,
  },
};

const MOCK_REVIEWS: RouteReview[] = [
  {
    id: "rv1",
    routeId: "42",
    journeyId: "1",
    userId: "principal-u1",
    userName: "Jane L.",
    rating: 5,
    content:
      "Punctual and comfortable ride. The express service is excellent — always on time and the seats are clean.",
    timestamp: Date.now() - 1000 * 60 * 60 * 48,
    edited: false,
    helpful: 12,
    reported: false,
    trustedReviewer: true,
  },
  {
    id: "rv2",
    routeId: "42",
    journeyId: "j2",
    userId: "principal-u2",
    userName: "Rathan M.",
    rating: 4,
    content:
      "Efficient route with a helpful driver. Slight delay at peak hours but overall great service.",
    timestamp: Date.now() - 1000 * 60 * 60 * 72,
    edited: false,
    helpful: 8,
    reported: false,
    trustedReviewer: false,
  },
  {
    id: "rv3",
    routeId: "42",
    journeyId: "j3",
    userId: "principal-u3",
    userName: "Katny C.",
    rating: 4,
    content:
      "Good service overall. The bus was clean and the driver was professional and courteous.",
    timestamp: Date.now() - 1000 * 60 * 60 * 120,
    edited: true,
    helpful: 5,
    reported: false,
    trustedReviewer: false,
  },
  {
    id: "rv4",
    routeId: "42",
    journeyId: "j4",
    userId: "principal-u4",
    userName: "Marco T.",
    rating: 3,
    content:
      "Decent service but the bus was quite crowded during rush hour. Could benefit from more frequent departures.",
    timestamp: Date.now() - 1000 * 60 * 60 * 200,
    edited: false,
    helpful: 3,
    reported: false,
    trustedReviewer: false,
  },
  {
    id: "rv5",
    routeId: "42",
    journeyId: "j5",
    userId: "principal-u5",
    userName: "Priya S.",
    rating: 5,
    content:
      "Consistently reliable and very clean. This is my daily commute and I am always satisfied with the service.",
    timestamp: Date.now() - 1000 * 60 * 60 * 360,
    edited: false,
    helpful: 20,
    reported: false,
    trustedReviewer: true,
  },
];

// Current user principal (mock — replace with real identity hook)
const CURRENT_USER_PRINCIPAL = "principal-u2";
const WITHIN_EDIT_WINDOW_MS = 24 * 60 * 60 * 1000;

// ─── Star display component ───────────────────────────────────────────────────
function StarDisplay({
  value,
  size = "sm",
}: {
  value: number;
  size?: "sm" | "md";
}) {
  const px = size === "md" ? "h-5 w-5" : "h-4 w-4";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`${px} ${s <= Math.round(value) ? "fill-accent text-accent" : "text-muted-foreground/30"}`}
        />
      ))}
    </div>
  );
}

// ─── Interactive star picker ──────────────────────────────────────────────────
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
      data-ocid="route_detail.star_picker"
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
          data-ocid={`route_detail.star.${star}`}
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

// ─── Truncated principal display ──────────────────────────────────────────────
function truncatePrincipal(userId: string, name?: string): string {
  if (name) return name;
  if (userId.startsWith("principal-")) return `${userId.slice(0, 16)}…`;
  if (userId.length > 12) return `${userId.slice(0, 8)}…${userId.slice(-4)}`;
  return userId;
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function RouteDetailPage() {
  const { t } = useTranslation();
  const { id } = useParams({ from: "/routes/$id" });
  const { actor } = useBackend();

  const route = MOCK_ROUTES[id] ?? {
    id,
    name: `Route ${id}`,
    description: "",
    origin: "—",
    destination: "—",
    averageRating: 0,
    totalRatings: 0,
  };

  const [reviews, setReviews] = useState<RouteReview[]>(MOCK_REVIEWS);
  const recentReviews = reviews.filter((r) => !r.reported).slice(0, 5);
  const avgRating =
    reviews.length > 0
      ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
      : 0;

  // Write-review panel state
  const [newRating, setNewRating] = useState(0);
  const [newText, setNewText] = useState("");
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Edit-review state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editRating, setEditRating] = useState(0);
  const [editText, setEditText] = useState("");
  const [editState, setEditState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const textValid = newText.trim().length >= 20;
  const editTextValid = editText.trim().length >= 20;

  function openEdit(review: RouteReview) {
    setEditingId(review.id);
    setEditRating(review.rating);
    setEditText(review.content);
    setEditState("idle");
  }

  async function handleSubmitReview() {
    if (!textValid || newRating === 0) return;
    setSubmitState("submitting");
    setSubmitError(null);
    try {
      if (actor && "submitReview" in actor) {
        await (
          actor as unknown as {
            submitReview: (r: Partial<RouteReview>) => Promise<void>;
          }
        ).submitReview({
          routeId: id,
          rating: newRating,
          content: newText,
        });
      }
      const newReview: RouteReview = {
        id: `rv_new_${Date.now().toString()}`,
        routeId: id,
        journeyId: "current",
        userId: CURRENT_USER_PRINCIPAL,
        userName: "You",
        rating: newRating,
        content: newText,
        timestamp: Date.now(),
        edited: false,
        helpful: 0,
        reported: false,
        trustedReviewer: false,
      };
      setReviews((prev) => [newReview, ...prev]);
      setSubmitState("success");
    } catch {
      setSubmitState("error");
      setSubmitError(t("common.error"));
    }
  }

  async function handleEditReview(reviewId: string) {
    if (!editTextValid || editRating === 0) return;
    setEditState("submitting");
    try {
      if (actor && "editReview" in actor) {
        await (
          actor as unknown as {
            editReview: (
              id: string,
              r: { rating: number; text: string },
            ) => Promise<void>;
          }
        ).editReview(reviewId, {
          rating: editRating,
          text: editText,
        });
      }
      setReviews((prev) =>
        prev.map((r) =>
          r.id === reviewId
            ? { ...r, rating: editRating, content: editText, edited: true }
            : r,
        ),
      );
      setEditState("success");
      setEditingId(null);
    } catch {
      setEditState("error");
    }
  }

  async function handleReport(reviewId: string) {
    try {
      if (actor && "reportReview" in actor) {
        await (
          actor as unknown as { reportReview: (id: string) => Promise<void> }
        ).reportReview(reviewId);
      }
      setReviews((prev) =>
        prev.map((r) =>
          r.id === reviewId ? { ...r, reportCount: (r.helpful ?? 0) + 1 } : r,
        ),
      );
    } catch {
      // silent
    }
  }

  return (
    <div
      className="max-w-screen-lg mx-auto px-4 py-6 space-y-6"
      data-ocid="route_detail.page"
    >
      {/* Back + Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Link
          to="/journeys"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 mb-4"
          data-ocid="route_detail.back_link"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("common.back")}
        </Link>

        <div className="flex items-start gap-3">
          <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Bus className="h-5 w-5 text-primary" />
          </div>
          <div className="min-w-0">
            <h1 className="text-xl font-display font-bold text-foreground truncate">
              {route.name}
            </h1>
            <div className="flex items-center gap-2 mt-0.5 flex-wrap">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {route.origin}
              </span>
              <span className="text-xs text-muted-foreground">→</span>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {route.destination}
              </span>
            </div>
          </div>
        </div>

        {route.description && (
          <p className="text-sm text-muted-foreground mt-3 leading-relaxed max-w-2xl">
            {route.description}
          </p>
        )}
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* LEFT — Rating banner + Reviews list */}
        <div className="lg:col-span-2 space-y-4">
          {/* Average rating banner */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
          >
            <Card
              className="card-elevated bg-gradient-to-r from-primary/5 to-accent/5 border-primary/10"
              data-ocid="route_detail.rating_banner"
            >
              <CardContent className="p-5 flex items-center gap-6">
                <div className="text-center flex-shrink-0">
                  <p className="text-4xl font-display font-bold text-foreground leading-none">
                    {avgRating.toFixed(1)}
                  </p>
                  <div className="mt-1.5 flex justify-center">
                    <StarDisplay value={avgRating} size="md" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1.5">
                    {route.totalRatings} {t("routes.reviews.totalReviews")}
                  </p>
                </div>

                <div className="flex-1 min-w-0 space-y-1.5">
                  {[5, 4, 3, 2, 1].map((star) => {
                    const count = reviews.filter(
                      (r) => r.rating === star,
                    ).length;
                    const pct =
                      reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                    return (
                      <div
                        key={star}
                        className="flex items-center gap-2 text-xs"
                      >
                        <span className="text-muted-foreground w-3 text-right">
                          {star}
                        </span>
                        <Star className="h-3 w-3 text-accent fill-accent flex-shrink-0" />
                        <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-accent rounded-full transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-muted-foreground w-3">
                          {count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Reviews list */}
          <div className="space-y-3" data-ocid="route_detail.reviews_list">
            {recentReviews.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
              >
                <Card
                  className="card-subtle"
                  data-ocid="route_detail.reviews.empty_state"
                >
                  <CardContent className="py-12 text-center space-y-2">
                    <Star className="h-10 w-10 text-muted-foreground/30 mx-auto" />
                    <p className="font-semibold text-foreground">
                      {t("routes.reviews.noReviews")}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {t("routes.reviews.noReviewsDesc")}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              recentReviews.map((review, idx) => {
                const isOwn = review.userId === CURRENT_USER_PRINCIPAL;
                const canEdit =
                  isOwn &&
                  Date.now() - review.timestamp < WITHIN_EDIT_WINDOW_MS;
                const isEditing = editingId === review.id;

                return (
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.07 + 0.12 }}
                    data-ocid={`route_detail.review.${idx + 1}`}
                  >
                    <Card
                      className={`card-subtle ${isOwn ? "border-primary/20" : ""}`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <Avatar className="h-9 w-9 flex-shrink-0">
                            <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                              {(review.userName || review.userId)
                                .slice(0, 2)
                                .toUpperCase()}
                            </AvatarFallback>
                          </Avatar>

                          <div className="flex-1 min-w-0">
                            {/* Reviewer meta */}
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-sm font-semibold text-foreground">
                                {truncatePrincipal(
                                  review.userId,
                                  review.userName,
                                )}
                              </span>
                              {isOwn && (
                                <Badge className="status-badge bg-primary/10 text-primary text-[10px] py-0.5 border border-primary/20">
                                  {t("routes.reviews.you")}
                                </Badge>
                              )}
                              {review.trustedReviewer && (
                                <Badge className="status-badge bg-secondary/15 text-secondary text-[10px] gap-1 py-0.5">
                                  <Award className="h-2.5 w-2.5" />
                                  {t("routes.reviews.trustedReviewer")}
                                </Badge>
                              )}
                              {review.edited && (
                                <span className="text-[10px] text-muted-foreground italic">
                                  {t("routes.reviews.edited")}
                                </span>
                              )}
                            </div>

                            {/* Stars + Date */}
                            {!isEditing && (
                              <div className="flex items-center gap-2 mt-0.5 mb-2">
                                <StarDisplay value={review.rating} />
                                <span className="text-xs text-muted-foreground">
                                  {new Date(
                                    review.timestamp,
                                  ).toLocaleDateString()}
                                </span>
                              </div>
                            )}

                            {/* Edit form */}
                            {isEditing ? (
                              <div className="mt-2 space-y-3">
                                <div className="space-y-1.5">
                                  <p className="text-xs text-muted-foreground">
                                    {t("routes.reviews.yourRating")}
                                  </p>
                                  <StarPicker
                                    value={editRating}
                                    onChange={setEditRating}
                                  />
                                </div>
                                <Textarea
                                  value={editText}
                                  onChange={(e) => setEditText(e.target.value)}
                                  className="min-h-[90px] text-sm resize-none"
                                  data-ocid={`route_detail.edit_textarea.${idx + 1}`}
                                />
                                <p
                                  className={`text-xs text-right font-mono ${editText.trim().length >= 20 ? "text-secondary" : "text-muted-foreground"}`}
                                >
                                  {editText.trim().length}/20
                                </p>
                                {editState === "error" && (
                                  <p
                                    className="text-xs text-destructive"
                                    data-ocid={`route_detail.edit_error_state.${idx + 1}`}
                                  >
                                    {t("common.error")}
                                  </p>
                                )}
                                <div className="flex gap-2">
                                  <Button
                                    size="sm"
                                    className="gap-1.5 text-xs"
                                    disabled={
                                      !editTextValid ||
                                      editRating === 0 ||
                                      editState === "submitting"
                                    }
                                    onClick={() => handleEditReview(review.id)}
                                    data-ocid={`route_detail.save_edit_button.${idx + 1}`}
                                  >
                                    {editState === "submitting" ? (
                                      <Skeleton className="h-3 w-3 rounded-full" />
                                    ) : (
                                      <Send className="h-3.5 w-3.5" />
                                    )}
                                    {t("common.save")}
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    className="text-xs"
                                    onClick={() => setEditingId(null)}
                                    data-ocid={`route_detail.cancel_edit_button.${idx + 1}`}
                                  >
                                    {t("common.cancel")}
                                  </Button>
                                </div>
                              </div>
                            ) : (
                              <>
                                <p className="text-sm text-foreground leading-relaxed">
                                  {review.content}
                                </p>

                                {/* Actions row */}
                                <div className="flex items-center gap-2 mt-3 flex-wrap">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-7 gap-1.5 text-xs text-muted-foreground hover:text-foreground"
                                    data-ocid={`route_detail.helpful_button.${idx + 1}`}
                                  >
                                    <ThumbsUp className="h-3.5 w-3.5" />
                                    {t("routes.reviews.helpful")} (
                                    {review.helpful})
                                  </Button>

                                  {canEdit && (
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="h-7 gap-1.5 text-xs text-primary hover:text-primary/80"
                                      onClick={() => openEdit(review)}
                                      data-ocid={`route_detail.edit_button.${idx + 1}`}
                                    >
                                      <Edit2 className="h-3.5 w-3.5" />
                                      {t("common.edit")}
                                    </Button>
                                  )}

                                  {!isOwn && (
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="h-7 gap-1.5 text-xs text-muted-foreground hover:text-destructive"
                                      onClick={() => handleReport(review.id)}
                                      data-ocid={`route_detail.report_button.${idx + 1}`}
                                    >
                                      <Flag className="h-3.5 w-3.5" />
                                      {t("routes.reviews.report")}
                                    </Button>
                                  )}

                                  {isOwn && !canEdit && (
                                    <span className="text-[10px] text-muted-foreground italic ml-1">
                                      {t("routes.reviews.editExpired")}
                                    </span>
                                  )}
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })
            )}
          </div>
        </div>

        {/* RIGHT — Write Review panel */}
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.18 }}
        >
          <Card
            className="card-elevated sticky top-6"
            data-ocid="route_detail.write_review_panel"
          >
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Star className="h-4 w-4 text-accent" />
                {t("routes.reviews.writeReview")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {submitState === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 space-y-2"
                  data-ocid="route_detail.review_success_state"
                >
                  <div className="h-12 w-12 rounded-full bg-secondary/20 flex items-center justify-center mx-auto">
                    <Star className="h-6 w-6 text-secondary fill-secondary" />
                  </div>
                  <p className="font-semibold text-foreground text-sm">
                    {t("routes.reviews.submitSuccess")}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t("routes.reviews.editWindow")}
                  </p>
                </motion.div>
              ) : (
                <>
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-muted-foreground">
                      {t("routes.reviews.yourRating")}
                    </p>
                    <StarPicker value={newRating} onChange={setNewRating} />
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <p className="text-xs font-medium text-muted-foreground">
                      {t("routes.reviews.yourReview")}
                    </p>
                    <Textarea
                      value={newText}
                      onChange={(e) => setNewText(e.target.value)}
                      placeholder={t("routes.reviews.reviewPlaceholder")}
                      className="min-h-[120px] text-sm resize-none"
                      data-ocid="route_detail.review_textarea"
                    />
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-muted-foreground">
                        {t("routes.reviews.minChars")}
                      </p>
                      <p
                        className={`text-xs font-mono ${newText.trim().length >= 20 ? "text-secondary" : "text-muted-foreground"}`}
                      >
                        {newText.trim().length}/20
                      </p>
                    </div>
                  </div>

                  {submitState === "error" && (
                    <p
                      className="text-xs text-destructive flex items-center gap-1"
                      data-ocid="route_detail.review_error_state"
                    >
                      <AlertCircle className="h-3.5 w-3.5" />
                      {submitError}
                    </p>
                  )}

                  <Button
                    className="w-full gap-2 transition-colors duration-200"
                    disabled={
                      newRating === 0 ||
                      !textValid ||
                      submitState === "submitting"
                    }
                    onClick={handleSubmitReview}
                    data-ocid="route_detail.submit_review_button"
                  >
                    {submitState === "submitting" ? (
                      <Skeleton className="h-4 w-4 rounded-full" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    {submitState === "submitting"
                      ? t("common.loading")
                      : t("routes.reviews.submit")}
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
