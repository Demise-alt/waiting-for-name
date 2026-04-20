module {
  public type UserId = Principal;
  public type Timestamp = Int;
  public type RouteId = Nat;
  public type JourneyId = Nat;
  public type NotificationId = Nat;
  public type ReviewId = Nat;
  public type SavedRouteId = Nat;

  public type Language = { #EN; #ES; #FR };
  public type Theme = { #light; #dark };

  public type Counters = {
    var nextNotifId : Nat;
    var nextSavedRouteId : Nat;
    var nextReviewId : Nat;
    var nextJourneyId : Nat;
  };
};
