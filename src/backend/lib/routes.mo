import Common "../types/common";
import Types "../types/routes";
import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

module {
  public func saveRoute(
    savedRoutes : List.List<Types.SavedRoute>,
    nextId : Nat,
    userId : Common.UserId,
    name : Text,
    startLocation : Text,
    destination : Text,
    waypoints : [Types.Waypoint],
  ) : Nat {
    let route : Types.SavedRoute = {
      id = nextId;
      userId;
      name;
      startLocation;
      destination;
      waypoints;
      createdAt = Time.now();
    };
    savedRoutes.add(route);
    nextId;
  };

  public func getSavedRoutesByUser(
    savedRoutes : List.List<Types.SavedRoute>,
    userId : Common.UserId,
  ) : [Types.SavedRoute] {
    savedRoutes.filter(func(r) { Principal.equal(r.userId, userId) }).toArray();
  };

  public func deleteSavedRoute(
    savedRoutes : List.List<Types.SavedRoute>,
    routeId : Common.SavedRouteId,
    caller : Common.UserId,
  ) : Bool {
    let sizeBefore = savedRoutes.size();
    let kept = savedRoutes.filter(func(r) {
      not (r.id == routeId and Principal.equal(r.userId, caller))
    });
    if (kept.size() < sizeBefore) {
      savedRoutes.clear();
      savedRoutes.append(kept);
      true;
    } else { false };
  };

  public func getSavedRouteById(
    savedRoutes : List.List<Types.SavedRoute>,
    routeId : Common.SavedRouteId,
    caller : Common.UserId,
  ) : ?Types.SavedRoute {
    savedRoutes.find(func(r) { r.id == routeId and Principal.equal(r.userId, caller) });
  };

  public func submitReview(
    reviews : List.List<Types.Review>,
    busRoutes : Map.Map<Common.RouteId, Types.BusRoute>,
    nextId : Nat,
    caller : Common.UserId,
    routeId : Common.RouteId,
    journeyId : Common.JourneyId,
    rating : Nat,
    text : Text,
  ) : { #ok : Nat; #err : Text } {
    if (rating < 1 or rating > 5) {
      return #err("Rating must be between 1 and 5");
    };
    if (text.size() < 10) {
      return #err("Review must be at least 10 characters");
    };
    // One review per journey per user
    let exists = reviews.find(func(r) {
      Principal.equal(r.userId, caller) and r.journeyId == journeyId and r.routeId == routeId
    });
    switch (exists) {
      case (?_) { return #err("You have already reviewed this journey") };
      case null {};
    };
    let now = Time.now();
    let review : Types.Review = {
      id = nextId;
      routeId;
      userId = caller;
      journeyId;
      rating;
      text;
      createdAt = now;
      updatedAt = now;
      reportCount = 0;
      isHidden = false;
    };
    reviews.add(review);
    recalcAverageRating(reviews, busRoutes, routeId);
    #ok(nextId);
  };

  public func getReviewsByRoute(
    reviews : List.List<Types.Review>,
    routeId : Common.RouteId,
  ) : [Types.Review] {
    reviews.filter(func(r) { r.routeId == routeId and not r.isHidden }).toArray();
  };

  public func editReview(
    reviews : List.List<Types.Review>,
    reviewId : Common.ReviewId,
    caller : Common.UserId,
    newRating : Nat,
    newText : Text,
  ) : { #ok; #err : Text } {
    if (newRating < 1 or newRating > 5) {
      return #err("Rating must be between 1 and 5");
    };
    if (newText.size() < 10) {
      return #err("Review must be at least 10 characters");
    };
    let now = Time.now();
    var found = false;
    var errMsg = "";
    reviews.mapInPlace(func(r) {
      if (r.id == reviewId and Principal.equal(r.userId, caller)) {
        // 24h edit window: 86_400_000_000_000 nanoseconds
        if (now - r.createdAt > 86_400_000_000_000) {
          errMsg := "Edit window has expired";
          r;
        } else {
          found := true;
          { r with rating = newRating; text = newText; updatedAt = now };
        };
      } else { r };
    });
    if (errMsg != "") { return #err(errMsg) };
    if (found) { #ok } else { #err("Review not found or not authorized") };
  };

  public func reportReview(
    reviews : List.List<Types.Review>,
    reviewId : Common.ReviewId,
    caller : Common.UserId,
  ) : Bool {
    var found = false;
    reviews.mapInPlace(func(r) {
      if (r.id == reviewId) {
        found := true;
        let newCount = r.reportCount + 1;
        // Hide if reported 3 or more times
        { r with reportCount = newCount; isHidden = newCount >= 3 };
      } else { r };
    });
    found;
  };

  public func recalcAverageRating(
    reviews : List.List<Types.Review>,
    busRoutes : Map.Map<Common.RouteId, Types.BusRoute>,
    routeId : Common.RouteId,
  ) {
    let visible = reviews.filter(func(r) { r.routeId == routeId and not r.isHidden });
    let total = visible.size();
    let sum = visible.foldLeft(0, func(acc, r) { acc + r.rating });
    let avg : Float = if (total == 0) { 0.0 } else {
      sum.toFloat() / total.toFloat()
    };
    switch (busRoutes.get(routeId)) {
      case (?route) {
        busRoutes.add(routeId, { route with averageRating = avg; totalRatings = total });
      };
      case null {};
    };
  };

  public func getBusRoute(
    busRoutes : Map.Map<Common.RouteId, Types.BusRoute>,
    routeId : Common.RouteId,
  ) : ?Types.BusRoute {
    busRoutes.get(routeId);
  };

  public func listBusRoutes(
    busRoutes : Map.Map<Common.RouteId, Types.BusRoute>,
  ) : [Types.BusRoute] {
    busRoutes.values().toArray();
  };
};
